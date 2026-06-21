const jwt = require("jsonwebtoken");
const SubAdmin = require("../models/SubAdmin");
const {HttpStatusCode} = require("axios");
const JwtService = require("../Services/JwtService");

const Student = require("../models/StudentSignup");
const jwtService = null;

async function authenticate(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                code: "TOKEN_MISSING",
                message: "Authentication token is required",
            });
        }

        const token = authHeader.split(" ")[1];

        const result = jwtService.verifyToken(
            token,
            "AUTHENTICATION"
        );

        if (result.code !== "SUCCESS") {
            return res.status(401).json({
                success: false,
                code: result.code,
                message: result.message,
            });
        }

        const user = await Student.findById(result.payload.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                code: "USER_NOT_FOUND",
                message: "User does not exist",
            });
        }

        req.user = user;

        next();
    } catch (err) {
        console.error(err);

        return res.status(500).json({
            success: false,
            code: "INTERNAL_SERVER_ERROR",
            message: "Something went wrong",
        });
    }
}

/**
 * Middleware to restrict access to Student accounts only
 */
exports.isStudent = (req, res, next) => {
    if (req.user && req.user.accountType === "Student") {
        return next();
    }
    return res.status(403).json({
        success: false,
        message: "Access denied. Student role required."
    });
};

/**
 * Middleware to restrict access to Admin accounts only
 */
exports.isAdmin = (req, res, next) => {
    if (req.user && (req.user.accountType === "Admin" || req.user.role === "admin")) {
        return next();
    }
    return res.status(403).json({
        success: false,
        message: "Access denied. Admin role required."
    });
};

/**
 * Middleware to restrict access to Instructor accounts only
 */
exports.isInstructor = (req, res, next) => {
    if (req.user && req.user.accountType === "Instructor") {
        return next();
    }
    return res.status(403).json({
        success: false,
        message: "Access denied. Instructor role required."
    });
};

/**
 * Middleware to dynamically verify SubAdmin permissions for a specific module/page
 * @param {string} page - The page name defined in SubAdmin page permissions (e.g. 'jobManagement')
 * @param {'access'|'edit'} [permissionType='access'] - The level of permission required
 */
exports.hasSubAdminPermission = (page, permissionType = "access") => {
    return async (req, res, next) => {
        try {
            // Admins bypass SubAdmin checks
            if (req.user && (req.user.accountType === "Admin" || req.user.role === "admin")) {
                return next();
            }

            // Check if user is a subadmin
            if (!req.user || req.user.role !== "subadmin") {
                return res.status(403).json({
                    success: false,
                    message: "Access denied. SubAdmin role required."
                });
            }

            const subAdmin = await SubAdmin.findById(req.user.id);
            if (!subAdmin) {
                return res.status(404).json({
                    success: false,
                    message: "SubAdmin profile not found"
                });
            }

            // Verify SubAdmin account status
            if (subAdmin.status !== "Active") {
                return res.status(403).json({
                    success: false,
                    message: "SubAdmin account is suspended or inactive"
                });
            }

            // Verify SubAdmin account validity date
            if (subAdmin.expiryDate && new Date(subAdmin.expiryDate) < new Date()) {
                return res.status(403).json({
                    success: false,
                    message: "SubAdmin account has expired"
                });
            }

            // Validate module access permissions
            const pagePermission = subAdmin.accessControl.find(c => c.page === page);
            if (!pagePermission || !pagePermission.access) {
                return res.status(403).json({
                    success: false,
                    message: `Access denied to '${page}' module`
                });
            }

            // Validate edit access permissions if requested
            if (permissionType === "edit" && !pagePermission.editAccess) {
                return res.status(403).json({
                    success: false,
                    message: `Edit access denied to '${page}' module`
                });
            }

            next();
        } catch (error) {
            next(error);
        }
    };
};

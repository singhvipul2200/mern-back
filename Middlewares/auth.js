const jwt = require("jsonwebtoken");
const SubAdmin = require("../Models/SubAdmin");

/**
 * Middleware to verify JWT token and authenticate user
 */
exports.isAuthenticated = (req, res, next) => {
    try {
        const token =
            req.cookies?.token ||
            req.headers?.authorization?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({success: false, message: "Token missing"});
        }

        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        return res.status(401).json({success: false, message: "Invalid token"});
    }
};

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

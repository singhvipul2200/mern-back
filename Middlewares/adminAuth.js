const jwt = require("jsonwebtoken");
const AdminUserRepository = require("../Repositories/AdminUserRepository");
const HR = require("../Models/HR.Account");

const isAuthenticated = async (req, res, next) => {
    try {
        const token =
            req.cookies?.token ||
            req.headers?.authorization?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({success: false, message: "Authentication token missing"});
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Check if user still exists and is active
        const adminUser = await AdminUserRepository.findById(decoded.id);
        if (!adminUser) {
            return res.status(401).json({success: false, message: "User account no longer exists"});
        }

        if (adminUser.status === "Inactive") {
            return res.status(401).json({success: false, message: "Admin account is deactivated"});
        }

        req.user = {
            id: adminUser._id,
            email: adminUser.email,
            role: adminUser.role,
            fullName: adminUser.fullName,
        };

        next();
    } catch (error) {
        let message = "Authentication failed";
        if (error.name === "TokenExpiredError") {
            message = "Token has expired, please refresh your session";
        } else if (error.name === "JsonWebTokenError") {
            message = "Invalid authentication token";
        }
        return res.status(401).json({success: false, message});
    }
};

// HR-specific auth middleware — looks up the HR collection
const isHRAuthenticated = async (req, res, next) => {
    try {
        const token =
            req.cookies?.token ||
            req.headers?.authorization?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({success: false, message: "Authentication token missing"});
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const hr = await HR.findById(decoded.id);
        if (!hr) {
            return res.status(401).json({success: false, message: "HR account no longer exists"});
        }

        if (hr.Status === "Inactive") {
            return res.status(401).json({success: false, message: "HR account is deactivated"});
        }

        if (hr.ExpireOn && new Date(hr.ExpireOn) < new Date()) {
            return res.status(401).json({success: false, message: "HR account has expired"});
        }

        req.user = {
            id: hr._id,
            email: hr.Email,
            role: "HR_RECRUITER",
            fullName: hr.FullName,
        };

        next();
    } catch (error) {
        let message = "Authentication failed";
        if (error.name === "TokenExpiredError") {
            message = "Token has expired, please refresh your session";
        } else if (error.name === "JsonWebTokenError") {
            message = "Invalid authentication token";
        }
        return res.status(401).json({success: false, message});
    }
};

module.exports = {
    isAuthenticated,
    isHRAuthenticated,
};

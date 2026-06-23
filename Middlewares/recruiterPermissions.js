const RecruiterDetail = require("../Models/RecruiterDetail");
const AppError = require("../errors/AppError");
const {HttpStatusCode} = require("axios");

/**
 * Middleware to verify granular permissions for HR_RECRUITER role
 * Checks if recruiter has specific permission for a resource and action
 * Also validates account expiry
 *
 * @param {string} resource - The resource category (jobManagement, candidateManagement, analytics)
 * @param {string} action - The specific action (canCreate, canEdit, canDelete, etc.)
 * @returns {Function} Express middleware function
 *
 * @example
 * router.post("/api/jobs", verifyRecruiterPermission("jobManagement", "canCreate"), createJob);
 */
const verifyRecruiterPermission = (resource, action) => {
    return async (req, res, next) => {
        try {
            // Ensure user is authenticated (should be handled by prior middleware)
            if (!req.user || !req.user.id) {
                throw new AppError("Authentication required", HttpStatusCode.Unauthorized, "AUTH_REQUIRED");
            }

            // Only check permissions for HR_RECRUITER role
            // Other roles (SUPER_ADMIN, SUB_ADMIN) bypass this check
            if (req.user.role !== "HR_RECRUITER") {
                return next();
            }

            // Fetch recruiter details with permissions
            const recruiterDetail = await RecruiterDetail.findOne({
                adminUser: req.user.id,
            }).populate("adminUser");

            if (!recruiterDetail) {
                throw new AppError("Recruiter profile not found. Contact administrator", HttpStatusCode.Forbidden, "RECRUITER_NOT_FOUND");
            }

            // Check if account has expired
            if (recruiterDetail.expiryDate && new Date(recruiterDetail.expiryDate) < new Date()) {
                throw new AppError("Your account has expired. Please contact administrator for renewal", HttpStatusCode.Forbidden, "ACCOUNT_EXPIRED");
            }

            // Validate permission exists
            if (!recruiterDetail.permissions || !recruiterDetail.permissions[resource]) {
                throw new AppError(`Access denied: Invalid permission configuration for ${resource}`, HttpStatusCode.Forbidden, "INVALID_PERMISSION_CONFIG");
            }

            // Check specific permission
            const hasPermission = recruiterDetail.permissions[resource][action];

            if (!hasPermission) {
                throw new AppError(
                    `Access denied: You don't have permission to ${action.replace("can", "").toLowerCase()} ${resource.replace("Management", "")}`,
                    HttpStatusCode.Forbidden,
                    "PERMISSION_DENIED"
                );
            }

            // Attach permissions to request for later use if needed
            req.recruiterPermissions = recruiterDetail.permissions;
            req.recruiterDetail = recruiterDetail;

            next();
        } catch (error) {
            // If it's already an AppError, pass it to error handler
            if (error.isOperational) {
                return next(error);
            }
            
            // For unexpected errors, wrap in AppError
            console.error("Error in verifyRecruiterPermission middleware:", error);
            return next(new AppError("Error validating permissions: " + error.message, HttpStatusCode.InternalServerError, "PERMISSION_CHECK_FAILED"));
        }
    };
};

/**
 * Middleware to check recruiter account expiry without specific permission check
 * Use this for general authenticated HR routes
 */
const verifyRecruiterExpiry = async (req, res, next) => {
    try {
        // Only check expiry for HR_RECRUITER role
        if (req.user && req.user.role === "HR_RECRUITER") {
            const recruiterDetail = await RecruiterDetail.findOne({
                adminUser: req.user.id,
            });

            if (!recruiterDetail) {
                throw new AppError("Recruiter profile not found", HttpStatusCode.Forbidden, "RECRUITER_NOT_FOUND");
            }

            if (recruiterDetail.expiryDate && new Date(recruiterDetail.expiryDate) < new Date()) {
                throw new AppError("Your account has expired. Please contact administrator", HttpStatusCode.Forbidden, "ACCOUNT_EXPIRED");
            }

            req.recruiterDetail = recruiterDetail;
        }

        next();
    } catch (error) {
        // If it's already an AppError, pass it to error handler
        if (error.isOperational) {
            return next(error);
        }
        
        // For unexpected errors, wrap in AppError
        console.error("Error in verifyRecruiterExpiry middleware:", error);
        return next(new AppError("Error validating account: " + error.message, HttpStatusCode.InternalServerError, "EXPIRY_CHECK_FAILED"));
    }
};

module.exports = {
    verifyRecruiterPermission,
    verifyRecruiterExpiry,
};

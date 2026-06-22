const RecruiterDetail = require("../Models/RecruiterDetail");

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
                return res.status(401).json({
                    success: false,
                    message: "Authentication required",
                });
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
                return res.status(403).json({
                    success: false,
                    message: "Recruiter profile not found. Contact administrator.",
                });
            }

            // Check if account has expired
            if (recruiterDetail.expiryDate && new Date(recruiterDetail.expiryDate) < new Date()) {
                return res.status(403).json({
                    success: false,
                    message: "Your account has expired. Please contact administrator for renewal.",
                });
            }

            // Validate permission exists
            if (!recruiterDetail.permissions || !recruiterDetail.permissions[resource]) {
                return res.status(403).json({
                    success: false,
                    message: `Access denied: Invalid permission configuration for ${resource}`,
                });
            }

            // Check specific permission
            const hasPermission = recruiterDetail.permissions[resource][action];

            if (!hasPermission) {
                return res.status(403).json({
                    success: false,
                    message: `Access denied: You don't have permission to ${action.replace("can", "").toLowerCase()} ${resource.replace("Management", "")}`,
                });
            }

            // Attach permissions to request for later use if needed
            req.recruiterPermissions = recruiterDetail.permissions;
            req.recruiterDetail = recruiterDetail;

            next();
        } catch (error) {
            console.error("Error in verifyRecruiterPermission middleware:", error);
            return res.status(500).json({
                success: false,
                message: "Error validating permissions: " + error.message,
            });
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
                return res.status(403).json({
                    success: false,
                    message: "Recruiter profile not found",
                });
            }

            if (recruiterDetail.expiryDate && new Date(recruiterDetail.expiryDate) < new Date()) {
                return res.status(403).json({
                    success: false,
                    message: "Your account has expired. Please contact administrator.",
                });
            }

            req.recruiterDetail = recruiterDetail;
        }

        next();
    } catch (error) {
        console.error("Error in verifyRecruiterExpiry middleware:", error);
        return res.status(500).json({
            success: false,
            message: "Error validating account: " + error.message,
        });
    }
};

module.exports = {
    verifyRecruiterPermission,
    verifyRecruiterExpiry,
};

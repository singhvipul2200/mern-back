const SubAdminRepository = require("../Repositories/SubAdminRepository");

const verifyPermission = (page, accessType = "view") => {
    return async (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({success: false, message: "Authentication required"});
        }

        if (req.user.role === "SUPER_ADMIN") return next();

        if (req.user.role === "HR_RECRUITER") return next();

        if (req.user.role === "SUB_ADMIN") {
            try {
                const subAdmin = await SubAdminRepository.findByAdminUserId(req.user.id);
                if (!subAdmin) {
                    return res.status(403).json({
                        success: false,
                        message: "Sub-admin profile access configuration not found"
                    });
                }
                if (subAdmin.expiryDate && subAdmin.expiryDate < new Date()) {
                    return res.status(403).json({
                        success: false,
                        message: "Access expired: Sub-admin account validity expired"
                    });
                }
                const perm = subAdmin.accessControl.find((p) => p.page === page);

                // 1. Page must have access: true
                if (!perm || !perm.access) {
                    return res.status(403).json({
                        success: false,
                        message: `Access denied: You do not have permissions to access the '${page}' module`
                    });
                }

                // 2. Edit routes require editAccess: true
                if (accessType === "edit" && !perm.editAccess) {
                    return res.status(403).json({
                        success: false,
                        message: `Access denied: You do not have write/edit access for the '${page}' module`
                    });
                }

                // 3. View routes require viewOnly: true OR editAccess: true
                if (accessType === "view" && !perm.viewOnly && !perm.editAccess) {
                    return res.status(403).json({
                        success: false,
                        message: `Access denied: You do not have view/read access for the '${page}' module`
                    });
                }

                return next();
            } catch (error) {
                return res.status(500).json({success: false, message: "Permission validation error: " + error.message});
            }
        } else if (req.user.role === "SUPPORT_EXECUTIVE") {
            const allowedPages = ["accountReviewStatus", "accountCreationStatus"];
            if (!allowedPages.includes(page)) {
                return res.status(403).json({
                    success: false,
                    message: `Access denied: Support Executives cannot access '${page}'`
                });
            }
            return next();
        } else {
            return res.status(403).json({
                success: false,
                message: "Forbidden: Granular permissions not configured for your role"
            });
        }
    };
};

module.exports = {verifyPermission};

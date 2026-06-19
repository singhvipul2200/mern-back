const SettingsRepository = require("../Repositories/SettingsRepository");
const AuditLogService = require("../Services/AuditLogService");
const AdminUserRepository = require("../Repositories/AdminUserRepository");

class SettingsController {
    async getProfile(req, res, next) {
        try {
            const adminUser = await AdminUserRepository.findById(req.user.id);
            if (!adminUser) {
                return res.status(404).json({
                    success: false,
                    message: "Admin profile not found",
                });
            }

            const profile = adminUser.toObject();
            delete profile.password;
            delete profile.refreshToken;

            return res.status(200).json({
                success: true,
                message: "Admin profile retrieved successfully",
                data: {profile},
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve admin profile: " + error.message,
            });
        }
    }

    async updateProfile(req, res, next) {
        try {
            const {fullName, email, mobileNumber} = req.body;
            const updateData = {};

            if (fullName) updateData.fullName = fullName;
            if (mobileNumber) updateData.mobileNumber = mobileNumber;
            if (email) {
                const existing = await AdminUserRepository.findByEmail(email);
                if (existing && String(existing._id) !== String(req.user.id)) {
                    return res.status(400).json({
                        success: false,
                        message: "Email is already used by another admin user",
                    });
                }
                updateData.email = email;
            }

            const updated = await AdminUserRepository.update(req.user.id, updateData);
            const profile = updated.toObject();
            delete profile.password;
            delete profile.refreshToken;

            await AuditLogService.log({
                actorId: req.user.id,
                actorEmail: req.user.email,
                action: "UPDATE_PROFILE",
                module: "SettingsManagement",
                targetId: req.user.id,
                details: updateData,
                ipAddress: req.ip || req.headers["x-forwarded-for"] || "",
            });

            return res.status(200).json({
                success: true,
                message: "Admin profile updated successfully",
                data: {profile},
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to update admin profile",
            });
        }
    }

    async getRegistrationFee(req, res, next) {
        try {
            const setting = await SettingsRepository.getRegistrationSetting();
            return res.status(200).json({
                success: true,
                message: "Registration fee settings retrieved successfully",
                data: setting,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve registration fee settings: " + error.message,
            });
        }
    }

    async updateRegistrationFee(req, res, next) {
        try {
            const {feeAmount, membershipDurationMonths, isEnabled} = req.body;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            const updated = await SettingsRepository.updateRegistrationSetting({
                feeAmount,
                membershipDurationMonths,
                isEnabled,
            });

            // Log Audit
            await AuditLogService.log({
                actorId: req.user.id,
                actorEmail: req.user.email,
                action: "UPDATE_REGISTRATION_SETTINGS",
                module: "SettingsManagement",
                targetId: updated._id,
                details: {feeAmount, membershipDurationMonths, isEnabled},
                ipAddress,
            });

            return res.status(200).json({
                success: true,
                message: "Registration fee settings updated successfully",
                data: updated,
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to update registration settings",
            });
        }
    }

    async getWebsiteMetrics(req, res, next) {
        try {
            const metrics = await SettingsRepository.getWebsiteMetrics();
            return res.status(200).json({
                success: true,
                message: "Website metrics retrieved successfully",
                data: metrics,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve website metrics: " + error.message,
            });
        }
    }

    async updateWebsiteMetrics(req, res, next) {
        try {
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const updated = await SettingsRepository.updateWebsiteMetrics(req.body);

            // Log Audit
            await AuditLogService.log({
                actorId: req.user.id,
                actorEmail: req.user.email,
                action: "UPDATE_WEBSITE_METRICS",
                module: "SettingsManagement",
                targetId: updated._id,
                details: req.body,
                ipAddress,
            });

            return res.status(200).json({
                success: true,
                message: "Website metrics updated successfully",
                data: updated,
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to update website metrics",
            });
        }
    }
}

module.exports = new SettingsController();

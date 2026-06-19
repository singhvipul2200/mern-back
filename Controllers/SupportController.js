const SupportService = require("../Services/SupportService");
const Students = require("../Models/StudentSignup");

class SupportController {
    async getSupportTeam(req, res, next) {
        try {
            const supportTeam = await SupportService.getSupportTeam();
            return res.status(200).json({
                success: true,
                message: "Support team list retrieved successfully",
                data: {
                    supportTeam,
                },
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve support team: " + error.message,
            });
        }
    }

    async getSupportMemberById(req, res, next) {
        try {
            const {id} = req.params;
            const member = await SupportService.getSupportMemberById(id);
            return res.status(200).json({
                success: true,
                message: "Support profile details retrieved successfully",
                data: {
                    supportMember: member,
                },
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Support member not found",
            });
        }
    }

    async createSupportMember(req, res, next) {
        try {
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const member = await SupportService.createSupportMember(req.body, req.user, ipAddress);
            return res.status(201).json({
                success: true,
                message: "Support team account created successfully",
                data: {
                    supportMember: member,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to create support team account",
            });
        }
    }

    async updateSupportMember(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const member = await SupportService.updateSupportMember(id, req.body, req.user, ipAddress);
            return res.status(200).json({
                success: true,
                message: "Support team account updated successfully",
                data: {
                    supportMember: member,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to update support team account",
            });
        }
    }

    async deleteSupportMember(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            await SupportService.deleteSupportMember(id, req.user, ipAddress);
            return res.status(200).json({
                success: true,
                message: "Support team account deleted successfully",
                data: {},
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to delete support team account",
            });
        }
    }

    async toggleStatus(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const member = await SupportService.toggleStatus(id, req.body, req.user, ipAddress);
            return res.status(200).json({
                success: true,
                message: "Support team account status toggled successfully",
                data: {
                    supportMember: member,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to toggle status",
            });
        }
    }
}

module.exports = new SupportController();
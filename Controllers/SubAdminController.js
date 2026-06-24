const SubAdminService = require("../Services/SubAdminService");
const { sendCsv } = require("../Utils/csv");

class SubAdminController {

    async getStats(req, res) {
        const stats = await SubAdminService.getStats();
        return res.status(200).json({
            success: true,
            message: "Sub-admin stats retrieved successfully",
            data: stats,
        });
    }

    async getSubAdmins(req, res) {
        const subAdmins = await SubAdminService.getSubAdmins();

        return res.status(200).json({
            success: true,
            message: "Sub-admin list retrieved successfully",
            data: { subAdmins },
        });
    }

    async exportSubAdmins(req, res) {
        const subAdmins = await SubAdminService.getSubAdmins();

        return sendCsv(res, "sub-admins.csv", subAdmins, [
            { label: "SubAdmin Detail ID",  value: (row) => row._id },
            { label: "Admin User ID",       value: (row) => row.adminUser?._id },
            { label: "Full Name",           value: (row) => row.adminUser?.fullName },
            { label: "Email",               value: (row) => row.adminUser?.email },
            { label: "Mobile Number",       value: (row) => row.adminUser?.mobileNumber },
            { label: "Status",              value: (row) => row.adminUser?.status },
            { label: "Expiry Date",         value: (row) => row.expiryDate },
            { label: "Created By",          value: (row) => row.createdBy?.email },
            { label: "Created At",          value: (row) => row.createdAt },
        ]);
    }

    async getSubAdminById(req, res) {
        const subAdmin = await SubAdminService.getSubAdminById(req.params.id);

        return res.status(200).json({
            success: true,
            message: "Sub-admin retrieved successfully",
            data: { subAdmin },
        });
    }

    async createSubAdmin(req, res) {
        const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
        const subAdmin = await SubAdminService.createSubAdmin(req.body, req.user, ipAddress);

        return res.status(201).json({
            success: true,
            message: "Sub-admin account created successfully",
            data: { subAdmin },
        });
    }

    async updateSubAdmin(req, res) {
        const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
        const subAdmin = await SubAdminService.updateSubAdmin(req.params.id, req.body, req.user, ipAddress);

        return res.status(200).json({
            success: true,
            message: "Sub-admin updated successfully",
            data: { subAdmin },
        });
    }

    async deleteSubAdmin(req, res) {
        const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
        await SubAdminService.deleteSubAdmin(req.params.id, req.user, ipAddress);

        return res.status(200).json({
            success: true,
            message: "Sub-admin deleted successfully",
            data: {},
        });
    }

    async toggleStatus(req, res) {
        const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
        const subAdmin = await SubAdminService.toggleStatus(req.params.id, req.body, req.user, ipAddress);

        return res.status(200).json({
            success: true,
            message: "Sub-admin status updated successfully",
            data: { subAdmin },
        });
    }

    async updateAccessControl(req, res) {
        const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
        const subAdmin = await SubAdminService.updateAccessControl(req.params.id, req.body, req.user, ipAddress);

        return res.status(200).json({
            success: true,
            message: "Sub-admin access control updated successfully",
            data: { subAdmin },
        });
    }
}

module.exports = new SubAdminController();

const SubAdminService = require("../Services/SubAdminService");
const {sendCsv} = require("../Utils/csv");

class SubAdminController {
    async getSubAdmins(req, res, next) {
        try {
            const subAdmins = await SubAdminService.getSubAdmins();
            return res.status(200).json({
                success: true,
                message: "Sub-admin list retrieved successfully",
                data: {
                    subAdmins,
                },
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve sub-admins: " + error.message,
            });
        }
    }

    async exportSubAdmins(req, res, next) {
        try {
            const subAdmins = await SubAdminService.getSubAdmins();
            return sendCsv(res, "sub-admins.csv", subAdmins, [
                {label: "SubAdmin Detail ID", value: (row) => row._id},
                {label: "Admin User ID", value: (row) => row.adminUser?._id},
                {label: "Full Name", value: (row) => row.adminUser?.fullName},
                {label: "Email", value: (row) => row.adminUser?.email},
                {label: "Mobile Number", value: (row) => row.adminUser?.mobileNumber},
                {label: "Status", value: (row) => row.adminUser?.status},
                {label: "Expiry Date", value: (row) => row.expiryDate},
                {label: "Created By", value: (row) => row.createdBy?.email},
                {label: "Created At", value: (row) => row.createdAt},
            ]);
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to export sub-admins: " + error.message,
            });
        }
    }

    async getSubAdminById(req, res, next) {
        try {
            const {id} = req.params;
            const subAdmin = await SubAdminService.getSubAdminById(id);

            return res.status(200).json({
                success: true,
                message: "Sub-admin profile details retrieved successfully",
                data: {
                    subAdmin,
                },
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Sub-admin not found",
            });
        }
    }

    async createSubAdmin(req, res, next) {
        try {
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const subAdmin = await SubAdminService.createSubAdmin(req.body, req.user, ipAddress);

            return res.status(201).json({
                success: true,
                message: "Sub-admin account created successfully",
                data: {
                    subAdmin,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to create sub-admin account",
            });
        }
    }

    async updateSubAdmin(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const subAdmin = await SubAdminService.updateSubAdmin(id, req.body, req.user, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Sub-admin account updated successfully",
                data: {
                    subAdmin,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to update sub-admin account",
            });
        }
    }

    async deleteSubAdmin(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            await SubAdminService.deleteSubAdmin(id, req.user, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Sub-admin account deleted successfully",
                data: {},
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to delete sub-admin account",
            });
        }
    }

    async toggleStatus(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const subAdmin = await SubAdminService.toggleStatus(id, req.body, req.user, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Sub-admin account status toggled successfully",
                data: {
                    subAdmin,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to toggle sub-admin status",
            });
        }
    }

    async updateAccessControl(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const subAdmin = await SubAdminService.updateAccessControl(id, req.body, req.user, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Sub-admin access control matrix updated successfully",
                data: {
                    subAdmin,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to update access control matrix",
            });
        }
    }
}

module.exports = new SubAdminController();

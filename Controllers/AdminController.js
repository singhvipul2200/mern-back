const AdminUser = require("../Models/AdminUser");

class AdminController {
    async getRecruiterJobOverview(req, res, next) {
        try {
            const { search = "" } = req.query;
            const data = await AdminUser.getRecruiterJobOverview(search);
            return res.status(200).json({
                success: true,
                message: "HR recruiters overview retrieved successfully",
                data,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve HR recruiters overview: " + error.message,
            });
        }
    }

    async getRecruiterJobDetail(req, res, next) {
        try {
            const { id } = req.params;
            const { search = "" } = req.query;
            const data = await AdminUser.getRecruiterJobDetail(id, search);
            if (!data) {
                return res.status(404).json({
                    success: false,
                    message: "Recruiter account not found",
                });
            }
            return res.status(200).json({
                success: true,
                message: "Recruiter job details retrieved successfully",
                data,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve recruiter job details: " + error.message,
            });
        }
    }
}

module.exports = new AdminController();
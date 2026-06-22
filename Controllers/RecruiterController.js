const RecruiterService = require("../Services/RecruiterService");

class RecruiterController {
    async getRecruiters(req, res, next) {
        try {
            const recruiters = await RecruiterService.getRecruiters();
            return res.status(200).json({
                success: true,
                message: "Recruiter list retrieved successfully",
                data: {
                    recruiters,
                },
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve recruiters: " + error.message,
            });
        }
    }

    async getRecruiterById(req, res, next) {
        try {
            const {id} = req.params;
            const recruiter = await RecruiterService.getRecruiterById(id);
            return res.status(200).json({
                success: true,
                message: "Recruiter profile details retrieved successfully",
                data: {
                    recruiter,
                },
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Recruiter not found",
            });
        }
    }

    async createRecruiter(req, res, next) {
        try {
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const recruiter = await RecruiterService.createRecruiter(req.body, req.user, ipAddress);
            return res.status(201).json({
                success: true,
                message: "Recruiter account created successfully",
                data: {
                    recruiter,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to create recruiter account",
            });
        }
    }

    async updateRecruiter(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const recruiter = await RecruiterService.updateRecruiter(id, req.body, req.user, ipAddress);
            return res.status(200).json({
                success: true,
                message: "Recruiter account updated successfully",
                data: {
                    recruiter,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to update recruiter account",
            });
        }
    }

    async deleteRecruiter(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            await RecruiterService.deleteRecruiter(id, req.user, ipAddress);
            return res.status(200).json({
                success: true,
                message: "Recruiter account deleted successfully",
                data: {},
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to delete recruiter account",
            });
        }
    }

    async toggleStatus(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const recruiter = await RecruiterService.toggleStatus(id, req.body, req.user, ipAddress);
            return res.status(200).json({
                success: true,
                message: "Recruiter account status toggled successfully",
                data: {
                    recruiter,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to toggle status",
            });
        }
    }

    async updatePermissions(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const recruiter = await RecruiterService.updatePermissions(id, req.body, req.user, ipAddress);
            return res.status(200).json({
                success: true,
                message: "Recruiter permissions updated successfully",
                data: {
                    recruiter,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to update permissions",
            });
        }
    }
}

module.exports = new RecruiterController();

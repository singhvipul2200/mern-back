const AuditLogService = require("../Services/AuditLogService");

class AuditLogController {
    async getLogs(req, res) {
        try {
            const {
                page = 1,
                limit = 20,
                module = "",
                action = "",
                actorEmail = "",
                fromDate = "",
                toDate = "",
            } = req.query;

            const result = await AuditLogService.getLogs({
                page,
                limit,
                module,
                action,
                actorEmail,
                fromDate,
                toDate,
            });

            return res.status(200).json({
                success: true,
                message: "Audit logs retrieved successfully",
                data: {
                    logs: result.logs,
                    total: result.total,
                    page: Number(page),
                    limit: Number(limit),
                },
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve audit logs: " + error.message,
            });
        }
    }

    async getLogById(req, res) {
        try {
            const log = await AuditLogService.getLogById(req.params.id);
            return res.status(200).json({
                success: true,
                message: "Audit log details retrieved successfully",
                data: {log},
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Audit log not found",
            });
        }
    }
}

module.exports = new AuditLogController();

const AuditLogRepository = require("../repositories/AuditLogRepository");

class AuditLogService {
    async log({actorId, actorEmail, action, module, targetId = null, details = {}, ipAddress = ""}) {
        try {
            await AuditLogRepository.create({
                actorId,
                actorEmail,
                action,
                module,
                targetId,
                details,
                ipAddress,
            });
        } catch (error) {
            // Fail silently to avoid breaking the core business flows due to logging errors
            console.error("Failed to record audit log:", error);
        }
    }

    async getLogs(params) {
        return await AuditLogRepository.findAndCountAll(params);
    }

    async getLogById(id) {
        const log = await AuditLogRepository.findById(id);
        if (!log) {
            throw new Error("Audit log not found");
        }
        return log;
    }
}

module.exports = new AuditLogService();

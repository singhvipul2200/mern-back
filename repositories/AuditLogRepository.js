const AdminAuditLog = require("../models/AuditLog");

class AuditLogRepository {
    async create(logData) {
        return await AdminAuditLog.create(logData);
    }

    async findAndCountAll({
                              page = 1,
                              limit = 20,
                              module = "",
                              action = "",
                              actorEmail = "",
                              fromDate = "",
                              toDate = ""
                          }) {
        const skip = (page - 1) * limit;

        const filter = {};
        if (module) {
            filter.module = module;
        }
        if (action) {
            filter.action = action;
        }
        if (actorEmail) {
            filter.actorEmail = {$regex: actorEmail, $options: "i"};
        }
        if (fromDate || toDate) {
            filter.createdAt = {};
            if (fromDate) filter.createdAt.$gte = new Date(fromDate);
            if (toDate) filter.createdAt.$lte = new Date(toDate);
        }

        const [logs, total] = await Promise.all([
            AdminAuditLog.find(filter)
                .populate("actorId", "fullName email role")
                .sort({createdAt: -1})
                .skip(skip)
                .limit(Number(limit)),
            AdminAuditLog.countDocuments(filter),
        ]);

        return {logs, total};
    }

    async findById(id) {
        return await AdminAuditLog.findById(id).populate("actorId", "fullName email role");
    }
}

module.exports = new AuditLogRepository();

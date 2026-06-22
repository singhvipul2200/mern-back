const SubAdminRepository = require("../Repositories/SubAdminRepository");
const AdminUserRepository = require("../Repositories/AdminUserRepository");
const AuditLogService = require("./AuditLogService");

class SubAdminService {
    async getSubAdmins() {
        return await SubAdminRepository.findAll();
    }

    async getSubAdminById(id) {
        const subAdmin = await SubAdminRepository.findById(id);
        if (!subAdmin) {
            throw new Error("Sub-admin account not found");
        }
        return subAdmin;
    }

    async createSubAdmin(subAdminData, creatorUser, ipAddress = "") {
        const {fullName, email, password, mobileNumber, expiryDate, accessControl} = subAdminData;

        // Check if user already exists
        const existing = await AdminUserRepository.findByEmail(email);
        if (existing) {
            throw new Error("Email ID is already registered");
        }

        // 1. Create AdminUser record
        const adminUser = await AdminUserRepository.create({
            fullName,
            email,
            password, // will be hashed by mongoose schema pre-save hook
            mobileNumber,
            role: "SUB_ADMIN",
            status: "Active",
        });

        // 2. Create SubAdminDetail record
        const subAdminDetail = await SubAdminRepository.create({
            adminUser: adminUser._id,
            accessControl: accessControl || [],
            expiryDate: new Date(expiryDate),
            createdBy: creatorUser.id,
        });

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUB_ADMIN_CREATION",
            module: "SubAdminManagement",
            targetId: subAdminDetail._id,
            details: {email, fullName},
            ipAddress,
        });

        return await SubAdminRepository.findById(subAdminDetail._id);
    }

    async updateSubAdmin(id, updateData, creatorUser, ipAddress = "") {
        const subAdmin = await SubAdminRepository.findById(id);
        if (!subAdmin) {
            throw new Error("Sub-admin account not found");
        }

        const {fullName, mobileNumber, expiryDate} = updateData;

        // 1. Update basic AdminUser details
        const userUpdate = {};
        if (fullName) userUpdate.fullName = fullName;
        if (mobileNumber) userUpdate.mobileNumber = mobileNumber;

        if (Object.keys(userUpdate).length > 0) {
            await AdminUserRepository.update(subAdmin.adminUser._id, userUpdate);
        }

        // 2. Update SubAdminDetail (expiryDate)
        const detailUpdate = {};
        if (expiryDate) detailUpdate.expiryDate = new Date(expiryDate);

        let updated = subAdmin;
        if (Object.keys(detailUpdate).length > 0) {
            updated = await SubAdminRepository.update(id, detailUpdate);
        }

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUB_ADMIN_UPDATE",
            module: "SubAdminManagement",
            targetId: id,
            details: {email: subAdmin.adminUser.email, userUpdate, expiryDate},
            ipAddress,
        });

        return await SubAdminRepository.findById(id);
    }

    async deleteSubAdmin(id, creatorUser, ipAddress = "") {
        const subAdmin = await SubAdminRepository.findById(id);
        if (!subAdmin) {
            throw new Error("Sub-admin account not found");
        }

        const email = subAdmin.adminUser.email;
        await SubAdminRepository.delete(id);

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUB_ADMIN_DELETION",
            module: "SubAdminManagement",
            targetId: id,
            details: {email},
            ipAddress,
        });
    }

    async toggleStatus(id, {status}, creatorUser, ipAddress = "") {
        if (!["Active", "Inactive"].includes(status)) {
            throw new Error("Invalid status. Must be Active or Inactive.");
        }

        const subAdmin = await SubAdminRepository.findById(id);
        if (!subAdmin) {
            throw new Error("Sub-admin account not found");
        }

        await AdminUserRepository.update(subAdmin.adminUser._id, {status});

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUB_ADMIN_STATUS_UPDATE",
            module: "SubAdminManagement",
            targetId: id,
            details: {email: subAdmin.adminUser.email, status},
            ipAddress,
        });

        return await SubAdminRepository.findById(id);
    }

    async updateAccessControl(id, {accessControl}, creatorUser, ipAddress = "") {
        const subAdmin = await SubAdminRepository.findById(id);
        if (!subAdmin) {
            throw new Error("Sub-admin account not found");
        }

        const updated = await SubAdminRepository.update(id, {accessControl});

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUB_ADMIN_PERMISSION_CHANGE",
            module: "SubAdminManagement",
            targetId: id,
            details: {email: subAdmin.adminUser.email, accessControl},
            ipAddress,
        });

        return updated;
    }
}

module.exports = new SubAdminService();

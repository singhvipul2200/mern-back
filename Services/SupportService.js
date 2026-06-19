const SupportRepository = require("../Repositories/SupportRepository");
const AdminUserRepository = require("../Repositories/AdminUserRepository");
const AuditLogService = require("./AuditLogService");

class SupportService {
    async getSupportTeam() {
        return await SupportRepository.findAll();
    }

    async getSupportMemberById(id) {
        const member = await SupportRepository.findById(id);
        if (!member) {
            throw new Error("Support account not found");
        }

        return member;
    }

    async createSupportMember(memberData, creatorUser, ipAddress = "") {
        const {
            fullName,
            email,
            password,
            mobileNumber,
            expiryDate,
            passingYearAccess,
            experienceAccess,
            databaseAccess,
            serialNumberRange
        } = memberData;

        // Check if user already exists
        const existing = await AdminUserRepository.findByEmail(email);
        if (existing) {
            throw new Error("Email ID is already registered");
        }

        // 1. Create AdminUser record
        const adminUser = await AdminUserRepository.create({
            fullName,
            email,
            password,
            mobileNumber: mobileNumber || "9999999999",
            role: "SUPPORT_EXECUTIVE",
            status: "Active",
        });

        // 2. Create SupportDetail record
        const supportDetail = await SupportRepository.create({
            adminUser: adminUser._id,
            expiryDate: new Date(expiryDate),
            passingYearAccess: passingYearAccess || {fromYear: 2020, toYear: 2028},
            experienceAccess: experienceAccess || ["All"],
            databaseAccess: databaseAccess || "all",
            serialNumberRange: serialNumberRange || {fromSerial: null, toSerial: null},
            createdBy: creatorUser.id,
        });

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUPPORT_EXECUTIVE_CREATION",
            module: "SupportTeamManagement",
            targetId: supportDetail._id,
            details: {email, fullName},
            ipAddress,
        });

        return await SupportRepository.findById(supportDetail._id);
    }

    async updateSupportMember(id, updateData, creatorUser, ipAddress = "") {
        const member = await SupportRepository.findById(id);
        if (!member) {
            throw new Error("Support account not found");
        }

        const {
            fullName,
            mobileNumber,
            expiryDate,
            passingYearAccess,
            experienceAccess,
            databaseAccess,
            serialNumberRange
        } = updateData;

        // 1. Update basic AdminUser details
        const userUpdate = {};
        if (fullName) userUpdate.fullName = fullName;
        if (mobileNumber) userUpdate.mobileNumber = mobileNumber;

        if (Object.keys(userUpdate).length > 0) {
            await AdminUserRepository.update(member.adminUser._id, userUpdate);
        }

        // 2. Update SupportDetail
        const detailUpdate = {};
        if (expiryDate) detailUpdate.expiryDate = new Date(expiryDate);
        if (passingYearAccess) detailUpdate.passingYearAccess = passingYearAccess;
        if (experienceAccess) detailUpdate.experienceAccess = experienceAccess;
        if (databaseAccess) detailUpdate.databaseAccess = databaseAccess;
        if (serialNumberRange) detailUpdate.serialNumberRange = serialNumberRange;

        let updated = member;
        if (Object.keys(detailUpdate).length > 0) {
            updated = await SupportRepository.update(id, detailUpdate);
        }

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUPPORT_EXECUTIVE_UPDATE",
            module: "SupportTeamManagement",
            targetId: id,
            details: {email: member.adminUser.email, userUpdate, detailUpdate},
            ipAddress,
        });

        return await SupportRepository.findById(id);
    }

    async deleteSupportMember(id, creatorUser, ipAddress = "") {
        const member = await SupportRepository.findById(id);
        if (!member) {
            throw new Error("Support account not found");
        }

        const email = member.adminUser.email;
        await SupportRepository.delete(id);

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUPPORT_EXECUTIVE_DELETION",
            module: "SupportTeamManagement",
            targetId: id,
            details: {email},
            ipAddress,
        });
    }

    async toggleStatus(id, {status}, creatorUser, ipAddress = "") {
        if (!["Active", "Inactive"].includes(status)) {
            throw new Error("Invalid status. Must be Active or Inactive.");
        }

        const member = await SupportRepository.findById(id);
        if (!member) {
            throw new Error("Support account not found");
        }

        await AdminUserRepository.update(member.adminUser._id, {status});

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUPPORT_EXECUTIVE_STATUS_UPDATE",
            module: "SupportTeamManagement",
            targetId: id,
            details: {email: member.adminUser.email, status},
            ipAddress,
        });

        return await SupportRepository.findById(id);
    }
}

module.exports = new SupportService();
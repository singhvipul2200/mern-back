const { HttpStatusCode } = require("axios");

const AppError = require("../errors/AppError");
const SubAdminRepository = require("../Repositories/SubAdminRepository");
const AdminUserRepository = require("../Repositories/AdminUserRepository");
const AuditLogService = require("./AuditLogService");

const TOTAL_PAGES = 9;

const computeAccessType = (accessControl = []) => {
    const granted = accessControl.filter(p => p.access).length;
    if (granted === TOTAL_PAGES) return "Full Access";
    return `Limited Access (${granted} Pages)`;
};

class SubAdminService {

    // ── Private helper ────────────────────────────────────────
    async _findWithAccessType(id) {
        const subAdmin = await SubAdminRepository.findById(id);
        if (!subAdmin) return null;
        return { ...subAdmin.toObject(), accessType: computeAccessType(subAdmin.accessControl) };
    }

    async getStats() {
        const subAdmins = await SubAdminRepository.findAll();
        const total = subAdmins.length;
        const inactive = subAdmins.filter(s => s.adminUser?.status === "Inactive").length;
        return { total, inactive };
    }

    async getSubAdmins() {
        const subAdmins = await SubAdminRepository.findAll();
        return subAdmins.map(s => ({
            ...s.toObject(),
            accessType: computeAccessType(s.accessControl),
        }));
    }

    async getSubAdminById(id) {
        const subAdmin = await SubAdminRepository.findById(id);

        if (!subAdmin) {
            throw new AppError("Sub-admin not found", HttpStatusCode.NotFound, "NOT_FOUND");
        }

        return {
            ...subAdmin.toObject(),
            accessType: computeAccessType(subAdmin.accessControl),
        };
    }

    async createSubAdmin(subAdminData, creatorUser, ipAddress = "") {
        const { fullName, email, password, mobileNumber, expiryDate, accessControl, status } = subAdminData;

        const existing = await AdminUserRepository.findByEmail(email);
        if (existing) {
            throw new AppError("Email is already registered", HttpStatusCode.Conflict, "EMAIL_CONFLICT");
        }

        // Step 1 — Create login credentials in AdminUser
        const adminUser = await AdminUserRepository.create({
            fullName,
            email,
            password, // bcrypt hashed by AdminUser pre-save hook
            mobileNumber,
            role: "SUB_ADMIN",
            status: status || "Active",
        });

        // Step 2 — Create SubAdminDetail with permissions
        const subAdminDetail = await SubAdminRepository.create({
            adminUser: adminUser._id,
            accessControl: accessControl || [],
            expiryDate: new Date(expiryDate),
            createdBy: creatorUser.id,
        });

        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUB_ADMIN_CREATION",
            module: "SubAdminManagement",
            targetId: subAdminDetail._id,
            details: { email, fullName },
            ipAddress,
        });

        return await this._findWithAccessType(subAdminDetail._id);
    }

    async updateSubAdmin(id, updateData, creatorUser, ipAddress = "") {
        const subAdmin = await SubAdminRepository.findById(id);

        if (!subAdmin) {
            throw new AppError("Sub-admin not found", HttpStatusCode.NotFound, "NOT_FOUND");
        }

        const { fullName, mobileNumber, expiryDate, status, accessControl } = updateData;

        // Update AdminUser fields if provided
        const userUpdate = {};
        if (fullName)      userUpdate.fullName = fullName;
        if (mobileNumber)  userUpdate.mobileNumber = mobileNumber;
        if (status)        userUpdate.status = status;

        if (Object.keys(userUpdate).length > 0) {
            await AdminUserRepository.update(subAdmin.adminUser._id, userUpdate);
        }

        // Update SubAdminDetail fields if provided
        const detailUpdate = {};
        if (expiryDate)    detailUpdate.expiryDate = new Date(expiryDate);
        if (accessControl) detailUpdate.accessControl = accessControl;

        if (Object.keys(detailUpdate).length > 0) {
            await SubAdminRepository.update(id, detailUpdate);
        }

        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUB_ADMIN_UPDATE",
            module: "SubAdminManagement",
            targetId: id,
            details: { email: subAdmin.adminUser.email, userUpdate, expiryDate },
            ipAddress,
        });

        return await this._findWithAccessType(id);
    }

    async deleteSubAdmin(id, creatorUser, ipAddress = "") {
        const subAdmin = await SubAdminRepository.findById(id);

        if (!subAdmin) {
            throw new AppError("Sub-admin not found", HttpStatusCode.NotFound, "NOT_FOUND");
        }

        const email = subAdmin.adminUser.email;

        await SubAdminRepository.delete(id);

        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUB_ADMIN_DELETION",
            module: "SubAdminManagement",
            targetId: id,
            details: { email },
            ipAddress,
        });
    }

    async toggleStatus(id, { status }, creatorUser, ipAddress = "") {
        if (!["Active", "Inactive"].includes(status)) {
            throw new AppError(
                "Invalid status. Must be Active or Inactive",
                HttpStatusCode.BadRequest,
                "INVALID_STATUS"
            );
        }

        const subAdmin = await SubAdminRepository.findById(id);

        if (!subAdmin) {
            throw new AppError("Sub-admin not found", HttpStatusCode.NotFound, "NOT_FOUND");
        }

        await AdminUserRepository.update(subAdmin.adminUser._id, { status });

        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUB_ADMIN_STATUS_UPDATE",
            module: "SubAdminManagement",
            targetId: id,
            details: { email: subAdmin.adminUser.email, status },
            ipAddress,
        });

        return await this._findWithAccessType(id);
    }

    async updateAccessControl(id, { accessControl }, creatorUser, ipAddress = "") {
        const subAdmin = await SubAdminRepository.findById(id);

        if (!subAdmin) {
            throw new AppError("Sub-admin not found", HttpStatusCode.NotFound, "NOT_FOUND");
        }

        await SubAdminRepository.update(id, { accessControl });

        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "SUB_ADMIN_PERMISSION_CHANGE",
            module: "SubAdminManagement",
            targetId: id,
            details: { email: subAdmin.adminUser.email, accessControl },
            ipAddress,
        });

        return await this._findWithAccessType(id);
    }
}

module.exports = new SubAdminService();

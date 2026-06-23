const RecruiterRepository = require("../Repositories/RecruiterRepository");
const AdminUserRepository = require("../Repositories/AdminUserRepository");
const AuditLogService = require("./AuditLogService");
const JobPosting = require("../Models/JobPostingmodel.HR");
const StudentDetails = require("../Models/studentDetails");
const AppError = require("../errors/AppError");
const {HttpStatusCode} = require("axios");
const NotificationTriggerService = require("./NotificationTriggerService");

class RecruiterService {
    async getRecruiters() {
        return await RecruiterRepository.findAll();
    }

    async getRecruiterById(id) {
        const recruiter = await RecruiterRepository.findById(id);
        if (!recruiter) {
            throw new AppError("Recruiter account not found", HttpStatusCode.NotFound, "RECRUITER_NOT_FOUND");
        }

        // Dynamic stats computation
        const adminUserId = recruiter.adminUser._id;
        const jobs = await JobPosting.find({PostedBy: adminUserId});
        const jobIds = jobs.map(j => j._id);

        const students = await StudentDetails.find({
            "appliedJobs.jobId": {$in: jobIds}
        });

        let totalCandidatesApplied = 0;
        let pendingInterview = 0;

        students.forEach(student => {
            if (Array.isArray(student.appliedJobs)) {
                student.appliedJobs.forEach(app => {
                    if (app.jobId && jobIds.some(id => id.toString() === app.jobId.toString())) {
                        totalCandidatesApplied++;
                        if (app.status === "Interview Scheduled") {
                            pendingInterview++;
                        }
                    }
                });
            }
        });

        // Convert to plain object and append dynamic stats
        const plain = recruiter.toObject();
        plain.stats = {
            totalJobsPosted: jobs.length,
            totalCandidatesApplied,
            pendingInterview,
        };

        return plain;
    }

    async createRecruiter(recruiterData, creatorUser, ipAddress = "") {
        const {fullName, email, password, mobileNumber, expiryDate} = recruiterData;

        // Check if user already exists
        const existing = await AdminUserRepository.findByEmail(email);
        if (existing) {
            throw new AppError("Email ID is already registered", HttpStatusCode.Conflict, "EMAIL_EXISTS");
        }

        // 1. Create AdminUser record
        const adminUser = await AdminUserRepository.create({
            fullName,
            email,
            password,
            mobileNumber: mobileNumber || "9999999999",
            role: "HR_RECRUITER",
            status: "Active",
        });

        // 2. Create RecruiterDetail record
        const recruiterDetail = await RecruiterRepository.create({
            adminUser: adminUser._id,
            expiryDate: new Date(expiryDate),
            createdBy: creatorUser.id,
        });

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "HR_RECRUITER_CREATION",
            module: "RecruiterManagement",
            targetId: recruiterDetail._id,
            details: {email, fullName},
            ipAddress,
        });

        // Populate adminUser for notification
        const populatedRecruiter = await RecruiterRepository.findById(recruiterDetail._id);

        // Send welcome notification (email + in-app)
        await NotificationTriggerService.notifyRecruiterCreated(populatedRecruiter);

        return await this.getRecruiterById(recruiterDetail._id);
    }

    async updateRecruiter(id, updateData, creatorUser, ipAddress = "") {
        const recruiter = await RecruiterRepository.findById(id);
        if (!recruiter) {
            throw new AppError("Recruiter account not found", HttpStatusCode.NotFound, "RECRUITER_NOT_FOUND");
        }

        const {fullName, mobileNumber, expiryDate} = updateData;

        // 1. Update basic AdminUser details
        const userUpdate = {};
        if (fullName) userUpdate.fullName = fullName;
        if (mobileNumber) userUpdate.mobileNumber = mobileNumber;

        if (Object.keys(userUpdate).length > 0) {
            await AdminUserRepository.update(recruiter.adminUser._id, userUpdate);
        }

        // 2. Update RecruiterDetail
        const detailUpdate = {};
        if (expiryDate) detailUpdate.expiryDate = new Date(expiryDate);

        if (Object.keys(detailUpdate).length > 0) {
            await RecruiterRepository.update(id, detailUpdate);
        }

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "HR_RECRUITER_UPDATE",
            module: "RecruiterManagement",
            targetId: id,
            details: {email: recruiter.adminUser.email, userUpdate, expiryDate},
            ipAddress,
        });

        return await this.getRecruiterById(id);
    }

    async deleteRecruiter(id, creatorUser, ipAddress = "") {
        const recruiter = await RecruiterRepository.findById(id);
        if (!recruiter) {
            throw new AppError("Recruiter account not found", HttpStatusCode.NotFound, "RECRUITER_NOT_FOUND");
        }

        const email = recruiter.adminUser.email;
        await RecruiterRepository.delete(id);

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "HR_RECRUITER_DELETION",
            module: "RecruiterManagement",
            targetId: id,
            details: {email},
            ipAddress,
        });
    }

    async toggleStatus(id, {status}, creatorUser, ipAddress = "") {
        if (!["Active", "Inactive"].includes(status)) {
            throw new AppError("Invalid status. Must be Active or Inactive", HttpStatusCode.BadRequest, "INVALID_STATUS");
        }

        const recruiter = await RecruiterRepository.findById(id);
        if (!recruiter) {
            throw new AppError("Recruiter account not found", HttpStatusCode.NotFound, "RECRUITER_NOT_FOUND");
        }

        await AdminUserRepository.update(recruiter.adminUser._id, {status});

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "HR_RECRUITER_STATUS_UPDATE",
            module: "RecruiterManagement",
            targetId: id,
            details: {email: recruiter.adminUser.email, status},
            ipAddress,
        });

        // Populate adminUser for notification
        const updatedRecruiter = await RecruiterRepository.findById(id);

        // Send status change notification (email + in-app)
        await NotificationTriggerService.notifyStatusChange(updatedRecruiter, status);

        return await this.getRecruiterById(id);
    }

    async updatePermissions(id, {permissions}, creatorUser, ipAddress = "") {
        const recruiter = await RecruiterRepository.findById(id);
        if (!recruiter) {
            throw new AppError("Recruiter account not found", HttpStatusCode.NotFound, "RECRUITER_NOT_FOUND");
        }

        // Update permissions
        await RecruiterRepository.update(id, {permissions});

        // Log Audit
        await AuditLogService.log({
            actorId: creatorUser.id,
            actorEmail: creatorUser.email,
            action: "HR_RECRUITER_PERMISSIONS_UPDATE",
            module: "RecruiterManagement",
            targetId: id,
            details: {email: recruiter.adminUser.email, permissions},
            ipAddress,
        });

        // Populate and send notification
        const updatedRecruiter = await RecruiterRepository.findById(id);
        await NotificationTriggerService.notifyPermissionsUpdated(updatedRecruiter);

        return await this.getRecruiterById(id);
    }
}

module.exports = new RecruiterService();

const EnquiryRepository = require("../Repositories/EnquiryRepository");
const AdminUserRepository = require("../Repositories/AdminUserRepository");
const NotificationService = require("./NotificationService");
const AuditLogService = require("./AuditLogService");
const AppError = require("../errors/AppError");
const {HttpStatusCode} = require("axios");

class EnquiryService {
    async getEnquiries(params) {
        return await EnquiryRepository.findAndCountAll(params);
    }

    async getEnquiryStats() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay());

        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

        const [total, todayCount, weekCount, monthCount] = await Promise.all([
            EnquiryRepository.count({}),
            EnquiryRepository.count({ createdAt: { $gte: today } }),
            EnquiryRepository.count({ createdAt: { $gte: startOfWeek } }),
            EnquiryRepository.count({ createdAt: { $gte: startOfMonth } })
        ]);

        return {
            total,
            today: todayCount,
            thisWeek: weekCount,
            thisMonth: monthCount,
        };
    }

    async getEnquiryById(id) {
        const enquiry = await EnquiryRepository.findById(id);
        if (!enquiry) {
            throw new AppError("Company enquiry not found", HttpStatusCode.NotFound, "ENQUIRY_NOT_FOUND");
        }
        return enquiry;
    }

    async createEnquiry(enquiryData) {
        const {
            companyName,
            companyWebsite,
            companySize,
            industry,
            contactPerson,
            email,
            phoneNumber,
            numberOfPositions,
            jobDesignation,
            experienceRequired,
            servicesRequired,
            discussionPoints,
            privacyPolicyAccepted
        } = enquiryData;

        // Validate required fields
        if (!privacyPolicyAccepted) {
            throw new AppError("Privacy policy must be accepted", HttpStatusCode.BadRequest, "PRIVACY_POLICY_REQUIRED");
        }

        if (!servicesRequired || servicesRequired.length === 0) {
            throw new AppError("At least one service must be selected", HttpStatusCode.BadRequest, "SERVICE_REQUIRED");
        }

        const newEnquiry = await EnquiryRepository.create({
            companyName,
            companyWebsite,
            companySize,
            industry,
            contactPerson,
            email,
            phoneNumber,
            numberOfPositions,
            jobDesignation,
            experienceRequired,
            servicesRequired,
            discussionPoints,
            privacyPolicyAccepted,
            status: "New",
        });

        return newEnquiry;
    }

    async updateEnquiry(id, updateFields, adminUser, ipAddress = "") {
        const enquiry = await EnquiryRepository.findById(id);
        if (!enquiry) {
            throw new AppError("Company enquiry not found", HttpStatusCode.NotFound, "ENQUIRY_NOT_FOUND");
        }

        const {status, assignedExecutiveId} = updateFields;
        const updateData = {};

        if (status) {
            if (!["New", "Contacted", "In Progress"].includes(status)) {
                throw new AppError("Invalid enquiry status", HttpStatusCode.BadRequest, "INVALID_STATUS");
            }
            updateData.status = status;
        }

        let assignedExecutive = null;
        if (assignedExecutiveId) {
            assignedExecutive = await AdminUserRepository.findById(assignedExecutiveId);
            if (!assignedExecutive) {
                throw new AppError("Assigned executive not found", HttpStatusCode.NotFound, "EXECUTIVE_NOT_FOUND");
            }
            updateData.assignedExecutive = assignedExecutiveId;
        }

        const updatedEnquiry = await EnquiryRepository.update(id, updateData);

        // Log Audit
        await AuditLogService.log({
            actorId: adminUser.id,
            actorEmail: adminUser.email,
            action: "ENQUIRY_UPDATE",
            module: "CompanyEnquiry",
            targetId: id,
            details: {
                status: updatedEnquiry.status,
                assignedTo: assignedExecutive ? assignedExecutive.fullName : undefined
            },
            ipAddress,
        });

        // Notify executive if newly assigned
        if (assignedExecutive && (!enquiry.assignedExecutive || enquiry.assignedExecutive._id.toString() !== assignedExecutiveId)) {
            await NotificationService.notifyEnquiryAssigned(
                assignedExecutive._id,
                assignedExecutive.email,
                updatedEnquiry._id,
                updatedEnquiry.companyName
            );
        }

        return updatedEnquiry;
    }

    async addNote(id, {text}, adminUser, ipAddress = "") {
        if (!text || text.trim().length === 0) {
            throw new AppError("Note content is required", HttpStatusCode.BadRequest, "NOTE_REQUIRED");
        }

        const enquiry = await EnquiryRepository.findById(id);
        if (!enquiry) {
            throw new AppError("Company enquiry not found", HttpStatusCode.NotFound, "ENQUIRY_NOT_FOUND");
        }

        const noteData = {
            author: adminUser.id,
            text: text.trim(),
        };

        const updatedEnquiry = await EnquiryRepository.addNote(id, noteData);

        // Log Audit
        await AuditLogService.log({
            actorId: adminUser.id,
            actorEmail: adminUser.email,
            action: "ENQUIRY_NOTE_ADDITION",
            module: "CompanyEnquiry",
            targetId: id,
            details: {textSnippet: text.substring(0, 50)},
            ipAddress,
        });

        return updatedEnquiry;
    }
}

module.exports = new EnquiryService();

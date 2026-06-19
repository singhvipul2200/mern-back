const EnquiryRepository = require("../Repositories/EnquiryRepository");
const AdminUserRepository = require("../Repositories/AdminUserRepository");
const NotificationService = require("./NotificationService");
const AuditLogService = require("./AuditLogService");

class EnquiryService {
    async getEnquiries(params) {
        return await EnquiryRepository.findAndCountAll(params);
    }

    async getEnquiryById(id) {
        const enquiry = await EnquiryRepository.findById(id);
        if (!enquiry) {
            throw new Error("Company enquiry not found");
        }
        return enquiry;
    }

    async updateEnquiry(id, updateFields, adminUser, ipAddress = "") {
        const enquiry = await EnquiryRepository.findById(id);
        if (!enquiry) {
            throw new Error("Company enquiry not found");
        }

        const {status, assignedExecutiveId} = updateFields;
        const updateData = {};

        if (status) {
            if (!["NEW", "IN_PROGRESS", "CONVERTED", "CLOSED"].includes(status)) {
                throw new Error("Invalid enquiry status");
            }
            updateData.status = status;
        }

        let assignedExecutive = null;
        if (assignedExecutiveId) {
            assignedExecutive = await AdminUserRepository.findById(assignedExecutiveId);
            if (!assignedExecutive) {
                throw new Error("Assigned support executive not found");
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
        if (!text) {
            throw new Error("Note content is required");
        }

        const enquiry = await EnquiryRepository.findById(id);
        if (!enquiry) {
            throw new Error("Company enquiry not found");
        }

        const noteData = {
            author: adminUser.id,
            text,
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

    async mockCreateEnquiry(enquiryData) {
        const CompanyEnquiryModel = require("../Models/CompanyEnquiry");
        return await CompanyEnquiryModel.create(enquiryData);
    }
}

module.exports = new EnquiryService();

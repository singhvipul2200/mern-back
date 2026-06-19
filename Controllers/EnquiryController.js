const EnquiryService = require("../Services/EnquiryService");
const {sendCsv} = require("../Utils/csv");

class EnquiryController {
    async getEnquiries(req, res, next) {
        try {
            const {page = 1, limit = 10, search = "", status = ""} = req.query;

            const result = await EnquiryService.getEnquiries({
                page,
                limit,
                search,
                status,
            });

            return res.status(200).json({
                success: true,
                message: "Corporate inquiries retrieved successfully",
                data: {
                    enquiries: result.enquiries,
                    total: result.total,
                    page: Number(page),
                    limit: Number(limit),
                },
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve corporate inquiries: " + error.message,
            });
        }
    }

    async exportEnquiries(req, res, next) {
        try {
            const {search = "", status = ""} = req.query;
            const result = await EnquiryService.getEnquiries({
                page: 1,
                limit: 100000,
                search,
                status,
            });

            return sendCsv(res, "company-enquiries.csv", result.enquiries, [
                {label: "Enquiry ID", value: (row) => row._id},
                {label: "Company Name", value: (row) => row.companyName},
                {label: "Contact Person", value: (row) => row.contactPerson},
                {label: "Email", value: (row) => row.email},
                {label: "Mobile Number", value: (row) => row.mobileNumber},
                {label: "Status", value: (row) => row.status},
                {label: "Assigned Executive", value: (row) => row.assignedExecutive?.email},
                {label: "Created At", value: (row) => row.createdAt},
            ]);
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to export company enquiries: " + error.message,
            });
        }
    }

    async getEnquiryById(req, res, next) {
        try {
            const {id} = req.params;
            const enquiry = await EnquiryService.getEnquiryById(id);

            return res.status(200).json({
                success: true,
                message: "Corporate enquiry details retrieved successfully",
                data: {
                    enquiry,
                },
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Enquiry not found",
            });
        }
    }

    async updateEnquiry(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            const updated = await EnquiryService.updateEnquiry(id, req.body, req.user, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Corporate enquiry updated successfully",
                data: {
                    enquiry: updated,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to update corporate enquiry",
            });
        }
    }

    async addNote(req, res, next) {
        try {
            const {id} = req.params;
            const {text} = req.body;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            const updated = await EnquiryService.addNote(id, {text}, req.user, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Follow-up note appended successfully",
                data: {
                    enquiry: updated,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to append follow-up note",
            });
        }
    }
}

module.exports = new EnquiryController();

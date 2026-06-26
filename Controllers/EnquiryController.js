const EnquiryService = require("../Services/EnquiryService");
const {sendCsv} = require("../Utils/csv");

class EnquiryController {
    async getDashboardStats(req, res, next) {
        try {
            const stats = await EnquiryService.getEnquiryStats();

            return res.status(200).json({
                success: true,
                message: "Enquiry statistics retrieved successfully",
                data: {
                    stats,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    async getEnquiries(req, res, next) {
        try {
            const {page = 1, limit = 50, search = "", status = ""} = req.query;

            const result = await EnquiryService.getEnquiries({
                page,
                limit,
                search,
                status,
            });

            return res.status(200).json({
                success: true,
                message: "Company enquiries retrieved successfully",
                data: {
                    enquiries: result.enquiries,
                    total: result.total,
                    page: Number(page),
                    limit: Number(limit),
                },
            });
        } catch (error) {
            next(error);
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
                {label: "Company Size", value: (row) => row.companySize},
                {label: "Industry", value: (row) => row.industry},
                {label: "Contact Person", value: (row) => row.contactPerson},
                {label: "Email", value: (row) => row.email},
                {label: "Phone Number", value: (row) => row.phoneNumber},
                {label: "Job Designation", value: (row) => row.jobDesignation},
                {label: "Experience Required", value: (row) => row.experienceRequired},
                {label: "Number of Positions", value: (row) => row.numberOfPositions},
                {label: "Services Required", value: (row) => row.servicesRequired?.join(", ")},
                {label: "Status", value: (row) => row.status},
                {label: "Assigned Executive", value: (row) => row.assignedExecutive?.fullName || "Unassigned"},
                {label: "Created At", value: (row) => row.createdAt},
            ]);
        } catch (error) {
            next(error);
        }
    }

    async getEnquiryById(req, res, next) {
        try {
            const {id} = req.params;
            const enquiry = await EnquiryService.getEnquiryById(id);

            return res.status(200).json({
                success: true,
                message: "Company enquiry details retrieved successfully",
                data: {
                    enquiry,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    async updateEnquiry(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            const updated = await EnquiryService.updateEnquiry(id, req.body, req.user, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Company enquiry updated successfully",
                data: {
                    enquiry: updated,
                },
            });
        } catch (error) {
            next(error);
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
                message: "Follow-up note added successfully",
                data: {
                    enquiry: updated,
                },
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new EnquiryController();

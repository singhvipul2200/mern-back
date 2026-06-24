const EnquiryService = require("../Services/EnquiryService");
const AppError = require("../errors/AppError");
const {HttpStatusCode} = require("axios");

/**
 * Public company enquiry submission from website
 * No authentication required
 */
const companyEnquiry = async (req, res, next) => {
    try {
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
        } = req.body;

        const newEnquiry = await EnquiryService.createEnquiry({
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
        });

        return res.status(201).json({
            success: true,
            message: "Company enquiry submitted successfully. Our team will contact you soon.",
            data: {
                enquiryId: newEnquiry._id
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get all enquiries with stats (for admin dashboard)
 * Requires authentication
 */
const getAllEnquiries = async (req, res, next) => {
    try {
        const {page = 1, limit = 50, search = "", status = ""} = req.query;

        // Get stats
        const stats = await EnquiryService.getEnquiryStats();

        // Get enquiries list
        const result = await EnquiryService.getEnquiries({
            page,
            limit,
            search,
            status,
        });

        return res.status(200).json({
            success: true,
            message: "Enquiries retrieved successfully",
            data: {
                stats: {
                    totalEnquiries: stats.total,
                    todayEnquiries: stats.today,
                    monthlyEnquiries: stats.thisMonth,
                    weeklyEnquiries: stats.thisWeek,
                },
                enquiries: result.enquiries,
                total: result.total,
                page: Number(page),
                limit: Number(limit),
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get enquiry by ID
 * Requires authentication
 */
const getEnquiryById = async (req, res, next) => {
    try {
        const {id} = req.params;
        const enquiry = await EnquiryService.getEnquiryById(id);

        return res.status(200).json({
            success: true,
            message: "Enquiry details retrieved successfully",
            data: {
                enquiry
            }
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Update enquiry status
 * Requires authentication
 */
const updateEnquiryStatus = async (req, res, next) => {
    try {
        const {id} = req.params;
        const {status, assignedExecutiveId} = req.body;
        const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

        // Validate user is authenticated
        if (!req.user || !req.user.id) {
            throw new AppError("Authentication required", HttpStatusCode.Unauthorized, "AUTH_REQUIRED");
        }

        const updatedEnquiry = await EnquiryService.updateEnquiry(
            id,
            {status, assignedExecutiveId},
            req.user,
            ipAddress
        );

        return res.status(200).json({
            success: true,
            message: "Enquiry status updated successfully",
            data: {
                enquiry: updatedEnquiry
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    companyEnquiry,
    getAllEnquiries,
    getEnquiryById,
    updateEnquiryStatus
};
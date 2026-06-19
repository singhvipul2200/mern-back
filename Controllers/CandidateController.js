const CandidateService = require("../Services/CandidateService");
const {sendCsv} = require("../Utils/csv");

class CandidateController {
    async getCandidates(req, res, next) {
        try {
            const {
                page = 1,
                limit = 10,
                search = "",
                status = "",
                sortBy = "createdAt",
                sortOrder = "desc"
            } = req.query;

            const result = await CandidateService.getCandidates({
                page,
                limit,
                search,
                status,
                sortBy,
                sortOrder,
            });

            return res.status(200).json({
                success: true,
                message: "Candidates retrieved successfully",
                data: {
                    candidates: result.candidates,
                    total: result.total,
                    page: Number(page),
                    limit: Number(limit),
                },
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve candidates: " + error.message,
            });
        }
    }

    async exportCandidates(req, res, next) {
        try {
            const {search = "", status = "", sortBy = "createdAt", sortOrder = "desc"} = req.query;
            const result = await CandidateService.getCandidates({
                page: 1,
                limit: 100000,
                search,
                status,
                sortBy,
                sortOrder,
            });

            return sendCsv(res, "candidates.csv", result.candidates, [
                {label: "Candidate ID", value: (row) => row._id},
                {label: "Full Name", value: (row) => row.student?.fullName},
                {label: "Email", value: (row) => row.student?.email},
                {label: "Mobile Number", value: (row) => row.mobileNumber},
                {label: "Application Status", value: (row) => row.applicationStatus},
                {label: "Profile Completed", value: (row) => row.profileCompleted},
                {label: "Account Status", value: (row) => row.accountStatus},
                {label: "Registration Number", value: (row) => row.registrationNumber},
                {label: "Created At", value: (row) => row.createdAt},
            ]);
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to export candidates: " + error.message,
            });
        }
    }

    async getCandidateById(req, res, next) {
        try {
            const {id} = req.params;
            const data = await CandidateService.getCandidateById(id);

            return res.status(200).json({
                success: true,
                message: "Candidate profile details retrieved successfully",
                data,
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Candidate profile not found",
            });
        }
    }

    async approveCandidate(req, res, next) {
        try {
            const {id} = req.params;
            const {comments} = req.body;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            const updated = await CandidateService.approveCandidate(id, req.user, comments, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Candidate approved successfully",
                data: {
                    candidate: updated,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to approve candidate",
            });
        }
    }

    async rejectCandidate(req, res, next) {
        try {
            const {id} = req.params;
            const {comments} = req.body;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            const updated = await CandidateService.rejectCandidate(id, req.user, comments, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Candidate rejected successfully",
                data: {
                    candidate: updated,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to reject candidate",
            });
        }
    }

    async requestResubmission(req, res, next) {
        try {
            const {id} = req.params;
            const {comments} = req.body;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            const updated = await CandidateService.requestResubmission(id, req.user, comments, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Candidate profile resubmission requested successfully",
                data: {
                    candidate: updated,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to request candidate resubmission",
            });
        }
    }
}

module.exports = new CandidateController();

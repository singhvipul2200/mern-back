const JobService = require("../Services/JobService");
const {sendCsv} = require("../Utils/csv");

class JobController {
    async getJobs(req, res, next) {
        try {
            const {page = 1, limit = 10, search = "", status = ""} = req.query;

            const result = await JobService.getJobs({
                page,
                limit,
                search,
                status,
            });

            return res.status(200).json({
                success: true,
                message: "Jobs retrieved successfully",
                data: {
                    jobs: result.jobs,
                    total: result.total,
                    page: Number(page),
                    limit: Number(limit),
                },
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve jobs: " + error.message,
            });
        }
    }

    async exportJobs(req, res, next) {
        try {
            const {search = "", status = ""} = req.query;
            const result = await JobService.getJobs({
                page: 1,
                limit: 100000,
                search,
                status,
            });

            return sendCsv(res, "jobs.csv", result.jobs, [
                {label: "Job ID", value: (row) => row._id},
                {label: "Title", value: (row) => row.jobTitle},
                {label: "Department", value: (row) => row.department},
                {label: "Location", value: (row) => row.location},
                {label: "Employment Type", value: (row) => row.employmentType},
                {label: "Experience Required", value: (row) => row.experienceRequired},
                {label: "Vacancies", value: (row) => row.totalVacancies},
                {label: "Status", value: (row) => row.status},
                {label: "Applications", value: (row) => row.applicationCount},
                {label: "Posted By", value: (row) => row.postedBy?.email},
                {label: "Created At", value: (row) => row.createdAt},
            ]);
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to export jobs: " + error.message,
            });
        }
    }

    async getJobById(req, res, next) {
        try {
            const {id} = req.params;
            const job = await JobService.getJobById(id);

            return res.status(200).json({
                success: true,
                message: "Job details retrieved successfully",
                data: {
                    job,
                },
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Job not found",
            });
        }
    }

    async createJob(req, res, next) {
        try {
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const job = await JobService.createJob(req.body, req.user, ipAddress);

            return res.status(201).json({
                success: true,
                message: "Job created successfully",
                data: {
                    job,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to create job",
            });
        }
    }

    async updateJob(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";
            const job = await JobService.updateJob(id, req.body, req.user, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Job updated successfully",
                data: {
                    job,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to update job",
            });
        }
    }

    async deleteJob(req, res, next) {
        try {
            const {id} = req.params;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            await JobService.deleteJob(id, req.user, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Job soft deleted successfully",
                data: {},
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to delete job",
            });
        }
    }

    async getAnalytics(req, res, next) {
        try {
            const analytics = await JobService.getJobAnalytics();

            return res.status(200).json({
                success: true,
                message: "Job analytics retrieved successfully",
                data: analytics,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve job analytics: " + error.message,
            });
        }
    }
}

module.exports = new JobController();

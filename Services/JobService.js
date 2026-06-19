const JobRepository = require("../Repositories/JobRepository");
const AuditLogService = require("./AuditLogService");
const Job = require("../Models/Job");

class JobService {
    async getJobs(params) {
        return await JobRepository.findAndCountAll(params);
    }

    async getJobById(id) {
        const job = await JobRepository.findById(id);
        if (!job) {
            throw new Error("Job not found");
        }
        return job;
    }

    async createJob(jobData, adminUser, ipAddress = "") {
        const job = await JobRepository.create({
            ...jobData,
            postedBy: adminUser.id,
        });

        // Log Audit
        await AuditLogService.log({
            actorId: adminUser.id,
            actorEmail: adminUser.email,
            action: "JOB_CREATION",
            module: "JobManagement",
            targetId: job._id,
            details: {jobTitle: job.jobTitle, status: job.status},
            ipAddress,
        });

        return job;
    }

    async updateJob(id, updateData, adminUser, ipAddress = "") {
        const job = await JobRepository.findById(id);
        if (!job) {
            throw new Error("Job not found");
        }

        const updatedJob = await JobRepository.update(id, updateData);

        // Log Audit
        await AuditLogService.log({
            actorId: adminUser.id,
            actorEmail: adminUser.email,
            action: "JOB_UPDATE",
            module: "JobManagement",
            targetId: id,
            details: {jobTitle: updatedJob.jobTitle, status: updatedJob.status},
            ipAddress,
        });

        return updatedJob;
    }

    async deleteJob(id, adminUser, ipAddress = "") {
        const job = await JobRepository.findById(id);
        if (!job) {
            throw new Error("Job not found");
        }

        await JobRepository.softDelete(id);

        // Log Audit
        await AuditLogService.log({
            actorId: adminUser.id,
            actorEmail: adminUser.email,
            action: "JOB_DELETION",
            module: "JobManagement",
            targetId: id,
            details: {jobTitle: job.jobTitle},
            ipAddress,
        });
    }

    async getJobAnalytics() {
        // MongoDB Aggregation for Job Status counts and applicant sums
        const statusSummary = await Job.aggregate([
            {
                $match: {isDeleted: {$ne: true}},
            },
            {
                $group: {
                    _id: "$status",
                    jobCount: {$sum: 1},
                    totalApplications: {$sum: "$applicationCount"},
                },
            },
        ]);

        const formattedSummary = {
            DRAFT: {count: 0, applications: 0},
            PUBLISHED: {count: 0, applications: 0},
            CLOSED: {count: 0, applications: 0},
            ARCHIVED: {count: 0, applications: 0},
        };

        let totalJobs = 0;
        let totalApplications = 0;

        statusSummary.forEach((item) => {
            if (formattedSummary[item._id]) {
                formattedSummary[item._id].count = item.jobCount;
                formattedSummary[item._id].applications = item.totalApplications;
            }
            totalJobs += item.jobCount;
            totalApplications += item.totalApplications;
        });

        return {
            statusSummary: formattedSummary,
            totalJobs,
            totalApplications,
            averageApplicationsPerJob: totalJobs > 0 ? (totalApplications / totalJobs).toFixed(2) : 0,
        };
    }
}

module.exports = new JobService();

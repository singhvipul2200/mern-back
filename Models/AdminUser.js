const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const {ROLES, USER_STATUS} = require("../Constants/roles");

const adminUserSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, "Full name is required"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            index: true,
        },
        password: {
            type: String,
            required: [true, "Password is required"],
        },
        mobileNumber: {
            type: String,
            required: [true, "Mobile number is required"],
            trim: true,
        },
        role: {
            type: String,
            enum: ["SUPER_ADMIN", "SUB_ADMIN", "SUPPORT_EXECUTIVE", "HR_RECRUITER"],
            required: true,
        },
        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active",
        },
        lastLogin: {
            type: Date,
        },
        refreshToken: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

// Encrypt password before saving
adminUserSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Helper method to compare password
adminUserSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// ── Static methods for Job Management Portal ────────────────────────────

// 1. Get overview of all recruiters with their aggregated job & applicant statistics
adminUserSchema.statics.getRecruiterJobOverview = async function (search = "") {
    // Ensure related models are registered
    const JobPosting = mongoose.models.JobPosting || require("./JobPostingmodel.HR");
    const JobApplication = mongoose.models.JobApplication || require("./JobApplication");

    // Total jobs posted globally
    const totalJobsPosted = await JobPosting.countDocuments();

    // Total active/open jobs globally
    const totalActiveJobs = await JobPosting.countDocuments({ JobStatus: "Active" });

    // Build filter to query HR_RECRUITERS
    const recruitersFilter = { role: "HR_RECRUITER" };
    if (search) {
        recruitersFilter.$or = [
            { fullName: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
        ];
    }

    const recruitersList = await this.find(recruitersFilter).select("fullName email status");

    const recruiters = [];
    for (const r of recruitersList) {
        // Find jobs posted by this recruiter
        const jobs = await JobPosting.find({ PostedBy: r._id }).select("_id");
        const jobIds = jobs.map((j) => j._id);

        // Fetch applications for these jobs
        const applications = await JobApplication.find({ job: { $in: jobIds } }).select("status");

        recruiters.push({
            _id: r._id,
            fullName: r.fullName,
            email: r.email,
            status: r.status,
            totalJobsPosted: jobs.length,
            totalAppliedCandidates: applications.length,
            totalPendingInterview: applications.filter((app) => app.status === "Interview Scheduled").length,
        });
    }

    return {
        totalJobsPosted,
        totalActiveJobs,
        recruiters,
    };
};

// 2. Get specific recruiter details, overall statistics, and their posted jobs
adminUserSchema.statics.getRecruiterJobDetail = async function (recruiterId, searchJobTitle = "") {
    // Ensure related models are registered
    const JobPosting = mongoose.models.JobPosting || require("./JobPostingmodel.HR");
    const JobApplication = mongoose.models.JobApplication || require("./JobApplication");

    const recruiter = await this.findOne({ _id: recruiterId, role: "HR_RECRUITER" }).select("fullName email status");
    if (!recruiter) {
        return null;
    }

    // Filter jobs by title if searched
    const jobFilter = { PostedBy: recruiterId };
    if (searchJobTitle) {
        jobFilter.jobTitle = { $regex: searchJobTitle, $options: "i" };
    }

    const jobs = await JobPosting.find(jobFilter);
    const jobIds = jobs.map((j) => j._id);

    // Fetch applications for current filtered jobs
    const applications = await JobApplication.find({ job: { $in: jobIds } }).select("job status");

    // Fetch recruiter-wide statistics
    const totalJobsPosted = await JobPosting.countDocuments({ PostedBy: recruiterId });
    const activeJobs = await JobPosting.countDocuments({ PostedBy: recruiterId, JobStatus: "Active" });
    const allRecruiterJobs = await JobPosting.find({ PostedBy: recruiterId }).select("_id");
    const allRecruiterJobIds = allRecruiterJobs.map((j) => j._id);
    const allApplications = await JobApplication.find({ job: { $in: allRecruiterJobIds } }).select("status");

    const totalCandidatesApplied = allApplications.length;
    const pendingInterview = allApplications.filter((app) => app.status === "Interview Scheduled").length;
    const interviewComplete = allApplications.filter((app) => app.status === "Shortlisted").length;

    const jobsWithStats = jobs.map((job) => {
        const jobApps = applications.filter((app) => app.job.toString() === job._id.toString());
        return {
            _id: job._id,
            jobTitle: job.jobTitle,
            jobType: job.EmploymentType,
            applicants: jobApps.length,
            pendingInterview: jobApps.filter((app) => app.status === "Interview Scheduled").length,
            status: job.JobStatus,
            postedOn: job.PostedOn,
        };
    });

    return {
        recruiter: {
            _id: recruiter._id,
            fullName: recruiter.fullName,
            email: recruiter.email,
            status: recruiter.status,
        },
        stats: {
            totalJobsPosted,
            activeJobs,
            totalCandidatesApplied,
            pendingInterview,
            interviewComplete,
        },
        jobs: jobsWithStats,
    };
};

module.exports = mongoose.model("AdminUser", adminUserSchema);


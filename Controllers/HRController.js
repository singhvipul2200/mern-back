const JobPosting = require("../Models/JobPostingmodel.HR");
const JobApplication = require("../Models/JobApplication");

// POST /hr/api/jobs
const createJob = async (req, res) => {
    try {
        const {
            jobTitle, Department, Location, EmploymentType,
            ExperienceRequired, TotalVacancies, TotalClientCompanies,
            JobDescription, SkillsRequired, EligibilityCriteria,
        } = req.body;

        const required = {
            jobTitle,
            Department,
            Location,
            EmploymentType,
            ExperienceRequired,
            TotalVacancies,
            TotalClientCompanies,
            JobDescription,
            EligibilityCriteria
        };
        for (const [field, value] of Object.entries(required)) {
            if (value === undefined || value === null || value === "") {
                return res.status(400).json({success: false, message: `${field} is required`});
            }
        }

        const job = await JobPosting.create({
            jobTitle, Department, Location, EmploymentType, ExperienceRequired,
            TotalVacancies, TotalClientCompanies, JobDescription, SkillsRequired,
            EligibilityCriteria, PostedBy: req.user.id,
        });

        return res.status(201).json({success: true, message: "Job posted successfully", data: job});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
};

// GET /hr/api/dashboard
const getDashboard = async (req, res) => {
    try {
        const jobs = await JobPosting.find({PostedBy: req.user.id});
        const jobIds = jobs.map((j) => j._id);
        const allApps = await JobApplication.find({job: {$in: jobIds}});

        const jobsWithStats = jobs.map((job) => {
            const apps = allApps.filter((a) => a.job.toString() === job._id.toString());
            return {
                ...job.toObject(),
                appliedCount: apps.length,
                pendingInterviews: apps.filter((a) => a.status === "Interview Scheduled").length,
            };
        });

        return res.status(200).json({
            success: true,
            data: {
                metrics: {
                    totalJobPosts: jobs.length,
                    activeJobPosts: jobs.filter((j) => j.JobStatus === "Active").length,
                    totalCandidatesApplied: allApps.length,
                    pendingInterview: allApps.filter((a) => a.status === "Interview Scheduled").length,
                    interviewCompleted: allApps.filter((a) => a.status === "Shortlisted").length,
                },
                jobs: jobsWithStats,
            },
        });
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
};

// GET /hr/api/jobs/:id/applications
const getJobApplications = async (req, res) => {
    try {
        const job = await JobPosting.findOne({_id: req.params.id, PostedBy: req.user.id});
        if (!job) return res.status(404).json({success: false, message: "Job not found"});

        const applications = await JobApplication.find({job: req.params.id})
            .populate("student", "fullName email")
            .populate("studentDetails", "totalWorkExperience resumeLink");

        const result = applications.map((app) => ({
            _id: app._id,
            name: app.student?.fullName || "N/A",
            email: app.student?.email || "N/A",
            experience: app.studentDetails?.totalWorkExperience || "N/A",
            resumeLink: app.studentDetails?.resumeLink || null,
            appliedOn: app.appliedOn,
            status: app.status,
        }));

        const stats = {
            total: applications.length,
            pending: applications.filter((a) => a.status === "Pending Review").length,
            shortlisted: applications.filter((a) => a.status === "Shortlisted").length,
            rejected: applications.filter((a) => a.status === "Rejected").length,
        };

        return res.status(200).json({success: true, data: {job, applications: result, stats}});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
};


// Valid status transitions: Active → inactive → Closed
const STATUS_TRANSITIONS = {
    Active: ["inactive"],
    inactive: ["Active", "Closed"],
    Closed: [],
};

const updateJob = async (req, res) => {
    try {
        const { id } = req.params;
        const job = await JobPosting.findById(id);
        if (!job) return res.status(404).json({ success: false, message: "Job not found" });

        // Ownership check
        if (job.PostedBy.toString() !== req.user.id.toString()) {
            return res.status(403).json({ success: false, message: "Forbidden: you can only update your own jobs" });
        }

        // Status workflow validation
        if (req.body.JobStatus && req.body.JobStatus !== job.JobStatus) {
            const allowed = STATUS_TRANSITIONS[job.JobStatus] || [];
            if (!allowed.includes(req.body.JobStatus)) {
                return res.status(400).json({
                    success: false,
                    message: `Invalid status transition: '${job.JobStatus}' → '${req.body.JobStatus}'. Allowed: ${allowed.join(", ") || "none"}`,
                });
            }
        }

        const updated = await JobPosting.findByIdAndUpdate(id, req.body, { new: true });
        return res.status(200).json({ success: true, message: "Job updated successfully", data: updated });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;
        const job = await JobPosting.findById(id);
        if (!job) return res.status(404).json({ success: false, message: "Job not found" });

        // Ownership check
        if (job.PostedBy.toString() !== req.user.id.toString()) {
            return res.status(403).json({ success: false, message: "Forbidden: you can only delete your own jobs" });
        }

        // Prevent deletion of Closed jobs
        if (job.JobStatus === "Closed") {
            return res.status(400).json({ success: false, message: "Closed jobs cannot be deleted" });
        }

        await JobPosting.findByIdAndDelete(id);
        return res.status(200).json({ success: true, message: "Job deleted successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};


// PUT /hr/api/applications/:appId/status
const updateApplicationStatus = async (req, res) => {
    try {
        const {status} = req.body;
        const valid = ["Pending Review", "Shortlisted", "Interview Scheduled", "Rejected"];
        if (!valid.includes(status)) {
            return res.status(400).json({success: false, message: "Invalid status"});
        }

        const application = await JobApplication.findById(req.params.appId).populate("job");
        if (!application) return res.status(404).json({success: false, message: "Application not found"});

        if (application.job.PostedBy.toString() !== req.user.id.toString()) {
            return res.status(403).json({success: false, message: "Forbidden"});
        }

        application.status = status;
        await application.save();

        return res.status(200).json({success: true, message: "Status updated", data: application});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
};

module.exports = {createJob, getDashboard, getJobApplications, updateApplicationStatus, updateJob, deleteJob};

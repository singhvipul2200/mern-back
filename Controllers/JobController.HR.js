const JobPosting = require("../Models/JobPostingmodel.HR");

const createJob = async (req, res) => {
    try {
        const {
            jobTitle,
            Department,
            Location,
            EmploymentType,
            ExperienceRequired,
            TotalVacancies,
            TotalClientCompanies,
            JobDescription,
            SkillsRequired,
            EligibilityCriteria,
        } = req.body;

        const requiredFields = {
            jobTitle,
            Department,
            Location,
            EmploymentType,
            ExperienceRequired,
            TotalVacancies,
            TotalClientCompanies,
            JobDescription,
            EligibilityCriteria,
        };

        for (const [field, value] of Object.entries(requiredFields)) {
            if (value === undefined || value === null || value === "") {
                return res.status(400).json({
                    success: false,
                    message: `${field} is required`,
                });
            }
        }

        const job = await JobPosting.create({
            jobTitle,
            Department,
            Location,
            EmploymentType,
            ExperienceRequired,
            TotalVacancies,
            TotalClientCompanies,
            JobDescription,
            SkillsRequired,
            EligibilityCriteria,
            //PostedBy: req.user.id,   //As of HR is not prsent so writing as default
            PostedBy: "6846f8a123456789abcdef12"
        });


        console.log("Job created:", job);
        return res.status(201).json({
            success: true,
            message: "Job posted successfully",
            data: job,
        });
    } catch (error) {
        console.log("Error creating job:", error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const getAllJobs = async (req, res) => {
    try {
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
        const skip = (page - 1) * limit;

        const { search, status, employmentType, location, sortBy = "PostedOn", sortOrder = "desc" } = req.query;

        // Build filter
        const filter = {};
        if (status) filter.JobStatus = status;
        if (employmentType) filter.EmploymentType = employmentType;
        if (location) filter.Location = { $regex: location, $options: "i" };
        if (search) {
            filter.$or = [
                { jobTitle: { $regex: search, $options: "i" } },
                { Department: { $regex: search, $options: "i" } },
                { Location: { $regex: search, $options: "i" } },
                { SkillsRequired: { $regex: search, $options: "i" } },
            ];
        }

        // Allowed sort fields
        const allowedSortFields = { jobTitle: 1, PostedOn: 1, TotalVacancies: 1, Location: 1 };
        const sortField = allowedSortFields[sortBy] !== undefined ? sortBy : "PostedOn";
        const sort = { [sortField]: sortOrder === "asc" ? 1 : -1 };

        const [jobs, total] = await Promise.all([
            JobPosting.find(filter).sort(sort).skip(skip).limit(limit),
            JobPosting.countDocuments(filter),
        ]);

        return res.status(200).json({
            success: true,
            message: "Jobs retrieved successfully",
            data: {
                jobs,
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

const getJobById = async (req, res) => {
    try {
        const job = await JobPosting.findById(req.params.id);
        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }
        return res.status(200).json({
            success: true,
            message: "Job retrieved successfully",
            data: job,
        });
    } catch (error) {
        console.log("Error retrieving job:", error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


module.exports = {
    createJob,
    getAllJobs,
    getJobById
};

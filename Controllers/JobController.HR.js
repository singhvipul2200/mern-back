const JobPosting = require("../models/JobPostingmodel.HR");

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
    const page = Number(req.query.page) || 1;

    if (page <= 0) {
        return res.status(400).json({
            success: false,
            message: `Page ${page} not found`,
        });
    }

    try {
        const count = await JobPosting.countDocuments();

        const jobs = await JobPosting.find()
            .skip((page - 1) * 10)
            .limit(10);

        const prev = page === 1
            ? null
            : `/public/jobs?page=${page - 1}`;

        const next = page * 10 >= count
            ? null
            : `/public/jobs?page=${page + 1}`;

        return res.status(200).json({
            success: true,
            message: "Jobs retrieved successfully",
            prev,
            next,
            totalJobs: count,
            count: jobs.length,
            jobs,
        });
    } catch (error) {
        console.log("Error retrieving jobs:", error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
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

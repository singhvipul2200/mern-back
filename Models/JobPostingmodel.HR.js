const mongoose = require("mongoose");

const jobPostingSchema = new mongoose.Schema({
    jobTitle: {
        type: String,
        required: true
    },
    Department: {
        type: String,
        required: true,
        enum: ["HR", "technical", "nontechnical"],
    },
    Location: {
        type: String,
        required: true
    },

    EmploymentType: {
        type: String,
        required: true,
        default: "fulltime",
        enum: ["fulltime", "parttime", "internship"],
    },
    ExperienceRequired: {
        type: String,
        required: true
    },
    TotalVacancies: {
        type: Number,
        required: true
    },
    TotalClientCompanies: {
        type: Number,
        required: true
    },
    JobDescription: {
        type: String,
        required: true
    },

    SkillsRequired: [String],

    EligibilityCriteria: {
        type: String,
        required: true
    },
    PostedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "HR",
        required: true
    },
    PostedOn: {
        type: Date,
        default: Date.now
    },
    JobStatus: {
        type: String,
        default: "Active",
        enum: ["Active", "inactive", "Closed"],
    },
});


module.exports = mongoose.model("JobPosting", jobPostingSchema);
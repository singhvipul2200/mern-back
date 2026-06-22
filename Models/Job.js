const mongoose = require("mongoose");
const {JOB_STATUS} = require("../Constants/status");

const jobSchema = new mongoose.Schema(
    {
        jobTitle: {
            type: String,
            required: [true, "Job title is required"],
            trim: true,
        },
        department: {
            type: String,
            required: [true, "Department is required"],
            trim: true,
        },
        location: {
            type: String,
            required: [true, "Location is required"],
            trim: true,
        },
        employmentType: {
            type: String,
            required: true,
            enum: ["fulltime", "parttime", "internship"],
            default: "fulltime",
        },
        experienceRequired: {
            type: String,
            required: [true, "Experience requirement is required"],
            trim: true,
        },
        totalVacancies: {
            type: Number,
            required: [true, "Total vacancies count is required"],
            min: 1,
        },
        totalClientCompanies: {
            type: Number,
            required: [true, "Total client companies count is required"],
            min: 1,
            default: 1,
        },
        jobDescription: {
            type: String,
            required: [true, "Job description is required"],
        },
        skillsRequired: {
            type: [String],
            default: [],
        },
        eligibilityCriteria: {
            type: String,
            required: [true, "Eligibility criteria is required"],
        },
        postedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "AdminUser",
            required: true,
        },
        postedOn: {
            type: Date,
            default: Date.now,
        },
        status: {
            type: String,
            enum: ["DRAFT", "PUBLISHED", "CLOSED", "ARCHIVED"],
            default: "DRAFT",
            index: true,
        },
        applicationCount: {
            type: Number,
            default: 0,
        },
        isDeleted: {
            type: Boolean,
            default: false,
            index: true,
        },
    },
    {
        timestamps: true,
    }
);

// Filter out deleted jobs by default when performing query operations
jobSchema.pre(/^find/, function (next) {
    this.find({isDeleted: {$ne: true}});
    next();
});

module.exports = mongoose.model("Job", jobSchema);

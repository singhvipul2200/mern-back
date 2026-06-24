const mongoose = require("mongoose");

const websiteMetricSchema = new mongoose.Schema(
    {
        activeJobs: {
            type: Number,
            default: 0,
            min: 0,
        },
        placements: {
            type: Number,
            default: 0,
            min: 0,
        },
        companies: {
            type: Number,
            default: 0,
            min: 0,
        },
        successRate: {
            type: Number,
            default: 0,
            min: 0,
        },
        clientSatisfaction: {
            type: Number,
            default: 0,
            min: 0,
        },
        candidateCount: {
            type: Number,
            default: 0,
            min: 0,
        },
        employerCommission: {
            type: Number,
            default: 0,
            min: 0,
        },
        recruiterCount: {
            type: Number,
            default: 0,
            min: 0,
        },
        jobCount: {
            type: Number,
            default: 0,
            min: 0,
        },
        placementCount: {
            type: Number,
            default: 0,
            min: 0,
        },
        recordedAt: {
            type: Date,
            default: Date.now,
            index: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("WebsiteMetric", websiteMetricSchema);

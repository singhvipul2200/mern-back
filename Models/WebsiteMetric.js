const mongoose = require("mongoose");

const websiteMetricSchema = new mongoose.Schema(
    {
        latest: {
            activeJobs: {
                type: Number,
                default: 0,
                min: 0,
            },
            successPlacements: {
                type: Number,
                default: 0,
                min: 0,
            },
            hiringCompanies: {
                type: Number,
                default: 0,
                min: 0,
            },
            employerCommunications: {
                type: Number,
                default: 0,
                min: 0,
            },
            successClientSatisfaction: {
                type: Number,
                default: 0,
                min: 0,
            }
        },

        history: [{
            activeJobs: {
                type: Number,
                default: 0,
                min: 0,
            },
            successPlacements: {
                type: Number,
                default: 0,
                min: 0,
            },
            hiringCompanies: {
                type: Number,
                default: 0,
                min: 0,
            },
            employerCommunications: {
                type: Number,
                default: 0,
                min: 0,
            },
            successClientSatisfaction: {
                type: Number,
                default: 0,
                min: 0,
            },
            recordedAt: {
                type: Date,
                default: Date.now,
                index: true,
            }
        }],
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("WebsiteMetric", websiteMetricSchema);

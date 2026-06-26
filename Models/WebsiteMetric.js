const mongoose = require("mongoose");

const websiteMetricSchema = new mongoose.Schema(
    {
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
        successRate: {
            type: Number,
            default: 0,
            min: 0,
        }
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("WebsiteMetric", websiteMetricSchema);

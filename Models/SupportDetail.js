const mongoose = require("mongoose");

const supportDetailSchema = new mongoose.Schema(
    {
        adminUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "AdminUser",
            required: [true, "Admin user reference is required"],
            unique: true,
            index: true,
        },

        expiryDate: {
            type: Date,
            required: [true, "Expiry date is required"],
        },

        passingYearAccess: {
            fromYear: {
                type: Number,
                default: 2020,
            },
            toYear: {
                type: Number,
                default: 2028,
            },
        },

        experienceAccess: {
            type: [String],
            default: ["All"],
        },

        databaseAccess: {
            type: String,
            enum: ["all", "custom"],
            default: "all",
        },

        serialNumberRange: {
            fromSerial: {
                type: Number,
                default: null,
            },
            toSerial: {
                type: Number,
                default: null,
            },
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "AdminUser",
            required: [true, "Created by admin reference is required"],
        },
    },

    {
        timestamps: true,
    }
);

module.exports = mongoose.model("SupportDetail", supportDetailSchema);

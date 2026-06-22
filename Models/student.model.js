const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            minlength: 3,
            maxlength: 50,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 250,
        },

        password: {
            type: String,
            required: true,
            minlength: 8,
            maxlength: 128,
        },

        active: {
            type: Boolean,
            default: false,
        },

        failedPasswordAttempts: {
            type: Number,
            default: 0,
        },

        loginAllowed: {
            type: Boolean,
            default: true,
        },

        loginAllowedAt: {
            type: Date,
            default: 0,
        },

        locked: {
            type: Boolean,
            default: false,
        },

        profileCompleted: {
            type: Boolean,
            default: false,
        },

        applicationStatus: {
            type: String,
            enum: ["ACTIVE", "PENDING_REVIEW", "PENDING_PAYMENT", "REJECTED"],
            default: "PENDING_REVIEW",
        },

        details: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "StudentDetails",
        },

        subscription: {
            type: {
                status: {
                    type: String,
                    enum: ["ACTIVE", "INACTIVE"],
                    default: "INACTIVE",
                },
                startDate: {
                    type: Date,
                    required: true,
                },
                endDate: {
                    type: Date,
                    required: true,
                },
                razorpayOrderId: {
                    type: String,
                    required: true,
                },

                razorpayPaymentId: {
                    type: String,
                    required: true,
                },

                lastPaymentAmount: {
                    type: Number,
                    required: true,
                },
            },
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Student", studentSchema);
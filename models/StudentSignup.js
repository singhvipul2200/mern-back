const mongoose = require("mongoose");

const studentSignupSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
        },

        accountType: {
            type: String,
            enum: ["Admin", "Student", "Instructor"],
            default: "Student",
        },

        additionalDetails: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "StudentDetails",
        },

        token: {
            type: String,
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
            required: false,
        },
        resetPasswordExpires: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("StudentSignup", studentSignupSchema);
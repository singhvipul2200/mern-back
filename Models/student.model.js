const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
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
            enum: ["ADMIN", "STUDENT", "INSTRUCTOR"],
            default: "STUDENT",
        },

        details: {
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

module.exports = mongoose.model("Student", studentSchema);
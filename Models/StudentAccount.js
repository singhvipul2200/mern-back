const mongoose = require("mongoose");

const StudentAccountSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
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

    recruiterComment: {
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
    },
});

module.exports = mongoose.model("StudentAccount", StudentAccountSchema);
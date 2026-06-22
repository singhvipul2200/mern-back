const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
    {
        candidate: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "StudentSignup",
            required: true,
            index: true,
        },
        amount: {
            type: Number,
            required: [true, "Payment amount is required"],
            min: 0,
        },
        transactionId: { // Utr
            type: String,
            index: true,
            trim: true,
        },

        paymentStatus: {
            type: String,
            enum: ["PENDING", "SUCCESS", "FAILED", "REFUNDED", "CREATED"],
            default: "PENDING",
        },

        orderId: {
            type: String,
            unique: true,
            required: true,
        },
        completedAt: Date,
        refundReason: {
            type: String,
            trim: true,
        },
        verifiedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "AdminUser",
        },
        verifiedAt: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Payment", paymentSchema);

const mongoose = require('mongoose');

const OTP = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        minlength: 5,
        maxlength: 250
    },

    otp: {
        type: String,
        required: true,
        minlength: 6,
    },

    expiredAt: {
        type: Date,
        required: true,
    },

    generateAttempts: {
        type: Number,
        default: 0
    },

    failedAttempts: {
        type: Number,
        default: 0
    },

    sendBlockedUntil: {
        type: Date
    },

    verificationBlockedUntil: {
        type: Date
    }
}, {timestamps: true});

module.exports = mongoose.model("Otp", OTP);
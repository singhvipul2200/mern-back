const mongoose = require("mongoose");

const otpRateLimitSchema = new mongoose.Schema({
  ip: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 5 * 60,
  },
});

module.exports = mongoose.model("OtpRateLimit", otpRateLimitSchema);
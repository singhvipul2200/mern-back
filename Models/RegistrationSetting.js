const mongoose = require("mongoose");

const registrationSettingSchema = new mongoose.Schema(
    {
        feeAmount: {
            type: Number,
            required: [true, "Fee amount is required"],
            min: 0,
            default: 0,
        },
        membershipDurationDays: {
            type: Number,
            required: [true, "Membership duration is required"],
            min: 1,
            default: 12, // 1 year
        },
        message: {
            type: String,
            required: true,
        },

        isEnabled: {
            type: Boolean,
            default: false,
        },

    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("RegistrationSetting", registrationSettingSchema);

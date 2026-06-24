//User Schema
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 100,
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

        mobileNumber: {
            type: String,
        },

        active: {
            type: Boolean,
            default: false,
        },

        locked: {
            type: Boolean,
            default: false,
        },

        role: {
            type: String,
            enum: [
                "SUPER_ADMIN",
                "SUB_ADMIN",
                "HR",
                "SUPPORT",
                "STUDENT",
            ],
            default: "STUDENT",
            required: true,
        },

        // add permisions here

        failedPasswordAttempts: {
            type: Number,
            default: 0,
            min: 0,
        },

        loginAllowed: {
            type: Boolean,
            default: true,
        },

        loginAllowedAt: {
            type: Date,
            default: null,
        },

        lastLogin: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

module.exports = mongoose.model("User", UserSchema);
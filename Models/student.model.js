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


        details: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "StudentDetails",
        },


    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Student", studentSchema);
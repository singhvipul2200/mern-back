const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const {ROLES, USER_STATUS} = require("../Constants/roles");

const adminUserSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, "Full name is required"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            index: true,
        },
        password: {
            type: String,
            required: [true, "Password is required"],
        },
        mobileNumber: {
            type: String,
            required: [true, "Mobile number is required"],
            trim: true,
        },
        role: {
            type: String,
            enum: ["SUPER_ADMIN", "SUB_ADMIN", "SUPPORT_EXECUTIVE", "HR_RECRUITER"],
            required: true,
        },
        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active",
        },
        lastLogin: {
            type: Date,
        },
        refreshToken: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

// Encrypt password before saving
adminUserSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Helper method to compare password
adminUserSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("AdminUser", adminUserSchema);

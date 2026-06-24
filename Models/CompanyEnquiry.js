const mongoose = require("mongoose");
const {ENQUIRY_STATUS} = require("../Constants/status");

const enquiryNoteSchema = new mongoose.Schema(
    {
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "AdminUser",
            required: true,
        },
        text: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        timestamps: {createdAt: true, updatedAt: false},
    }
);

const companyEnquirySchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: [true, "Company name is required"],
            trim: true,
        },
        contactPerson: {
            type: String,
            required: [true, "Contact person name is required"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            lowercase: true,
            trim: true,
        },
        mobileNumber: {
            type: String,
            required: [true, "Mobile number is required"],
            trim: true,
        },
        status: {
            type: String,
            enum: ["NEW", "IN_PROGRESS", "CONVERTED", "CLOSED"],
            default: "NEW",
            index: true,
        },
        assignedExecutive: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "AdminUser",
            index: true,
        },
        notes: {
            type: [enquiryNoteSchema],
            default: [],
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("CompanyEnquiry", companyEnquirySchema);

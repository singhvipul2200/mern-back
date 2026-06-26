const mongoose = require("mongoose");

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
        // Basic Company Information
        companyName: {
            type: String,
            required: [true, "Company name is required"],
            trim: true,
            index: true,
        },
        companyWebsite: {
            type: String,
            trim: true,
            default: null,
        },
        companySize: {
            type: String,
            required: [true, "Company size is required"],
            trim: true,
        },
        industry: {
            type: String,
            required: [true, "Industry is required"],
            enum: [
                "IT",
                "Finance",
                "Healthcare",
                "Education",
                "Manufacturing",
                "Retail",
                "Consulting",
                "E-commerce",
                "Telecommunications",
                "Media & Entertainment",
                "Real Estate",
                "Hospitality",
                "Logistics",
                "Automotive",
                "Pharmaceutical",
                "Other",
            ],
        },
        
        // Contact Information
        contactPerson: {
            type: String,
            required: [true, "Contact person name is required"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Business email is required"],
            lowercase: true,
            trim: true,
            index: true,
        },
        phoneNumber: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true,
        },
        
        // Hiring Requirements
        numberOfPositions: {
            type: Number,
            required: [true, "Number of positions to hire is required"],
            min: [1, "At least 1 position is required"],
        },
        jobDesignation: {
            type: String,
            required: [true, "Job designation/role is required"],
            trim: true,
        },
        experienceRequired: {
            type: String,
            required: [true, "Experience requirement is required"],
            trim: true,
        },
        
        // Services Required (Multiple checkboxes from UI)
        servicesRequired: {
            type: [String],
            required: [true, "At least one service is required"],
            enum: [
                "Permanent Staffing",
                "Contract Staffing",
                "Executive Search",
                "Campus Hiring",
                "Employer Branding",
                "Resume Database Access",
                "Other HR Solutions",
            ],
            validate: {
                validator: function(arr) {
                    return arr && arr.length > 0;
                },
                message: "At least one service must be selected"
            }
        },
        
        // Additional Information
        discussionPoints: {
            type: String,
            trim: true,
            default: null,
        },
        
        // Status Management
        status: {
            type: String,
            enum: ["New", "Contacted", "In Progress"],
            default: "New",
            index: true,
        },
        
        // Assignment
        assignedExecutive: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "AdminUser",
            index: true,
            default: null,
        },
        
        // Notes/Follow-ups
        notes: {
            type: [enquiryNoteSchema],
            default: [],
        },
        
        // Privacy Policy Acceptance
        privacyPolicyAccepted: {
            type: Boolean,
            required: true,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Index for better query performance
companyEnquirySchema.index({ createdAt: -1 });
companyEnquirySchema.index({ companyName: 1, email: 1 });
companyEnquirySchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model("CompanyEnquiry", companyEnquirySchema);

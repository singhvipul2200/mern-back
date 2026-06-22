/**
 * SubAdmin Schema
 * 
 * This model represents administrative accounts with page-specific permissions.
 * It links directly to the base `AdminUser` credential document and provides
 * fine-grained role-based access control (RBAC) settings.
 */

const mongoose = require("mongoose");

/**
 * Access Control Sub-Schema
 * Defines access permissions for individual admin portal features.
 */
const accessControlSchema = new mongoose.Schema(
  {
    page: {
      type: String,
      required: [true, "Page name is required for access control entry"],
      enum: [
        "dashboard",
        "accountCreationStatus",
        "accountReviewStatus",
        "registrationFeeStatus",
        "websiteUpdates",
        "jobManagement",
        "companyEnquiries",
        "paymentManagement",
        "adminSetting",
      ],
    },
    access: { 
      type: Boolean, 
      default: false 
    },
    viewOnly: { 
      type: Boolean, 
      default: false 
    },
    editAccess: { 
      type: Boolean, 
      default: false 
    },
  },
  { _id: false }
);

/**
 * SubAdmin Main Schema
 */
const subAdminSchema = new mongoose.Schema(
  {
    // Link to the main credential / login document in the AdminUser collection
    adminUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AdminUser",
      required: [true, "Admin user reference is required for sub-admin detail"],
      unique: true,
      index: true,
    },
    
    // Page-specific permissions
    accessControl: {
      type: [accessControlSchema],
      default: [],
    },
    
    // Expiration date for the sub-admin account
    expiryDate: {
      type: Date,
      required: [true, "Expiry date is required for sub-admin account"],
    },
    
    // Admin who created this sub-admin
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AdminUser",
      required: [true, "Creator reference is required"],
    },
  },
  {
    timestamps: true, // Automatically manage createdAt and updatedAt
  }
);

// Register and export the model as SubAdminDetail
module.exports = mongoose.model("SubAdminDetail", subAdminSchema);
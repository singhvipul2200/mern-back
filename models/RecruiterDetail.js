const mongoose = require("mongoose");

const recruiterDetailSchema = new mongoose.Schema(
  {
    adminUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AdminUser",
      required: [true, "Admin user reference is required"],
      unique: true,
      index: true,
    },
    expiryDate: {
      type: Date,
      required: [true, "Expiry date is required"],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AdminUser",
      required: [true, "Created by admin reference is required"],
    },
    // Granular permission system for recruiter actions
    permissions: {
      type: {
        jobManagement: {
          canCreate: { type: Boolean, default: true },
          canEdit: { type: Boolean, default: true },
          canDelete: { type: Boolean, default: false },
          canPublish: { type: Boolean, default: true },
        },
        candidateManagement: {
          canView: { type: Boolean, default: true },
          canUpdateStatus: { type: Boolean, default: true },
          canExport: { type: Boolean, default: false },
          canScheduleInterview: { type: Boolean, default: true },
        },
        analytics: {
          canViewStats: { type: Boolean, default: true },
          canExportReports: { type: Boolean, default: false },
        },
      },
      default: () => ({
        jobManagement: {
          canCreate: true,
          canEdit: true,
          canDelete: false,
          canPublish: true,
        },
        candidateManagement: {
          canView: true,
          canUpdateStatus: true,
          canExport: false,
          canScheduleInterview: true,
        },
        analytics: {
          canViewStats: true,
          canExportReports: false,
        },
      }),
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("RecruiterDetail", recruiterDetailSchema);

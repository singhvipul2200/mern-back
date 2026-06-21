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
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("RecruiterDetail", recruiterDetailSchema);

const mongoose = require("mongoose");

const jobApplicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JobPosting",
      required: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentSignup",
      required: true,
    },
    studentDetails: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentDetails",
    },
    status: {
      type: String,
      enum: ["Pending Review", "Shortlisted", "Interview Scheduled", "Rejected"],
      default: "Pending Review",
    },
    appliedOn: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

jobApplicationSchema.index({ job: 1, student: 1 }, { unique: true });

module.exports = mongoose.model("JobApplication", jobApplicationSchema);

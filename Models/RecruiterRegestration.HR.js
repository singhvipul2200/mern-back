const mongoose = require("mongoose");

const recruiterRegistration = new mongoose.Schema({
  CompanyName: {
    type: String,
    required: true,
  },
  CompanyWebsite: {
    type: String,
    required: true,
  },
  CompanySize: {
    type: String,
    required: true,
  },
  ContactPersonName: {
    type: String,
    required: true,
  },
  BusinessEmailID: {
    type: String,
    required: true,
    unique: true,
  },
  PhoneNumber: {
    type: String,
    required: true,
    unique: true
  },
  Enquirydate: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    default: "New",
    enum: ["New", "Contacted", "InProgress"],
  },
  Industry: {
    type: String,
    required: true,
    enum: [
      "IT",
      "Finance",
      "Healthcare",
      "Education",
      "Manufacturing",
      "Retail",
      "Other",
    ],
  },
  NumberOfPositionToHire: {
    type: Number,
    required: true,
  },
  JobDesignation: {
    type: String,
    required: true,
  },
  ExperienceRequired: {
    type: String,
    required: true,
  },
  NeedYourServiceIn: {
    type: String,
    required: true,
    enum: ["Campus Hiring", "Lateral Hiring", "Internship Hiring"],
  },
  PointOfDiscuissionForCallBAckRequest: {
    type: String,
  },
  privacyPolicyAccepted: {
    type: Boolean,
    required: true,
    default: false
  }
});

module.exports = mongoose.model("RecruiterRegistration", recruiterRegistration);

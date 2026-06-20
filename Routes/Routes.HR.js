const express = require("express");
const router = express.Router();
const {getAllJobs, getJobById} = require("../Controllers/JobController.HR");
const {isAuthenticated: isHRAuthenticated} = require("../Middlewares/adminAuth");
const {authorizeRoles} = require("../Middlewares/rbac");
const {
    createJob,
    getDashboard,
    getJobApplications,
    updateApplicationStatus,
    updateJob,
    deleteJob,
} = require("../Controllers/HRController");
const {companyEnquiry, getAllEnquiries} = require("../Controllers/CompanyEnquires.HR");

// Public — used by student job listing
router.get("/jobs", getAllJobs);
router.get("/jobs/:id", getJobById);

// Company enquiry (public)
router.post("/Enquires", companyEnquiry);
router.get("/Enquires", getAllEnquiries);

// Protected HR routes — HR_RECRUITER or SUPER_ADMIN (for testing)
router.use("/api", isHRAuthenticated, authorizeRoles("HR_RECRUITER", "SUPER_ADMIN"));
router.get("/api/dashboard", getDashboard);
router.post("/api/jobs", createJob);
router.get("/api/jobs/:id/applications", getJobApplications);
router.put("/api/jobs/:id", updateJob);
router.delete("/api/jobs/:id", deleteJob);
router.put("/api/applications/:appId/status", updateApplicationStatus);

module.exports = router;

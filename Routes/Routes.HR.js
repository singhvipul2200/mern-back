
const express = require("express");
const router = express.Router();
const {getAllJobs, getJobById} = require("../Controllers/JobController.HR");
const {isAuthenticated: isHRAuthenticated} = require("../Middlewares/adminAuth");
const {authorizeRoles} = require("../Middlewares/rbac");
const {verifyRecruiterPermission} = require("../Middlewares/recruiterPermissions");
const {
    createJob,
    getDashboard,
    getJobApplications,
    updateApplicationStatus,
    updateJob,
    deleteJob,
} = require("../Controllers/HRController");
const {
    companyEnquiry,
    getAllEnquiries,
} = require("../Controllers/CompanyEnquires.HR");

// ─────────────────────────────────────────────────────────
// Public Routes (No authentication required)
// ─────────────────────────────────────────────────────────
router.get("/jobs", getAllJobs);
router.get("/jobs/:id", getJobById);

// ─────────────────────────────────────────────────────────
// Protected HR Recruiter Routes
// All routes require authentication + HR_RECRUITER role
// ─────────────────────────────────────────────────────────
router.use("/api", isAuthenticated, authorizeRoles("HR_RECRUITER"));

// Dashboard - requires view stats permission
router.get("/api/dashboard", 
    verifyRecruiterPermission("analytics", "canViewStats"),
    getDashboard
);

// Job Management - with granular permissions
router.post("/api/jobs", 
    verifyRecruiterPermission("jobManagement", "canCreate"),
    createJob
);

router.get("/api/jobs/:id/applications", 
    verifyRecruiterPermission("candidateManagement", "canView"),
    getJobApplications
);

router.put("/api/jobs/:id", 
    verifyRecruiterPermission("jobManagement", "canEdit"),
    updateJob
);

router.delete("/api/jobs/:id", 
    verifyRecruiterPermission("jobManagement", "canDelete"),
    deleteJob
);

router.put("/api/applications/:appId/status", 
    verifyRecruiterPermission("candidateManagement", "canUpdateStatus"),
    updateApplicationStatus
);

// ─────────────────────────────────────────────────────────
// Company Enquiry Routes
// ─────────────────────────────────────────────────────────
router.post("/Enquires", companyEnquiry);
router.get("/Enquires", getAllEnquiries);

module.exports = router;

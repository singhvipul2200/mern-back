const express = require("express");
const router = express.Router();
const {getAllJobs, getJobById} = require("../Controllers/JobController.HR");
const {isAuthenticated} = require("../Middlewares/adminAuth");
const {authorizeRoles} = require("../Middlewares/rbac");
const {
    createJob,
    getDashboard,
    getJobApplications,
    updateApplicationStatus,
    updateJob,
    deleteJob
} = require("../Controllers/HRController");

// Public — used by student job listing
router.get("/jobs", getAllJobs);
router.get("/jobs/:id", getJobById);

// <<<<<<< backend-dev
// =======
// const {createJob,getAllJobs,getJobById} = require("../Controllers/JobController.HR");
// const authMiddleware = require("../Middlewares/auth");
// >>>>>>> main

// Protected HR routes
router.use("/api", isAuthenticated, authorizeRoles("HR_RECRUITER"));
router.get("/api/dashboard", getDashboard);
router.post("/api/jobs", createJob);
router.get("/api/jobs/:id/applications", getJobApplications);
router.put("/api/jobs/:id", updateJob);
router.delete("/api/jobs/:id", deleteJob);
router.put("/api/applications/:appId/status", updateApplicationStatus);

module.exports = router;
// const {createJob,getAllJobs,getJobById} = require("../controllers/JobController.HR");
// const authMiddleware = require("../middlewares/auth");
const {
    companyEnquiry,
    getAllEnquiries,
    getEnquiryById,
    updateEnquiryStatus,
} = require("../Controllers/CompanyEnquires.HR");


// const { createHRAccount,recruiterList,recruiterById,recruiterStatus ,recruiterAccount} = require("../controllers/HR.Account");

// // router.post("/jobs",authMiddleware,createJob);   // please Do not remove this comment (By Rishabh jain) As of now for testing not using this authentication
// router.post("/jobs",createJob);   //As of now for testing not using this authentication

// router.get("/jobs",getAllJobs);

// router.get("/jobs/:id",getJobById);

router.post("/Enquires", companyEnquiry);

router.get("/Enquires", getAllEnquiries);

// router.get("/Enquires/:id",getEnquiryById);

// router.patch("/Enquires/:id",updateEnquiryStatus);

// router.post("/createHRAccount",createHRAccount);

// router.get("/recruiterList", recruiterList);

// router.get("/recruiter/:id", recruiterById);


// router.put("/recruiter/:id",recruiterStatus);


// router.delete("/recruiter/:id", recruiterAccount)


module.exports = router;

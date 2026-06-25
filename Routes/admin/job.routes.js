const express = require("express");
const router = express.Router();
const JobController = require("../../Controllers/JobController");
const AdminController = require("../../Controllers/AdminController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {verifyPermission} = require("../../Middlewares/permissions");
const {validateRequest} = require("../../Middlewares/validate");
const {createJobSchema, updateJobSchema} = require("../../Validations/admin.validation");

router.get("/", isAuthenticated, verifyPermission("jobManagement", "view"), JobController.getJobs);
router.get("/analytics", isAuthenticated, verifyPermission("jobManagement", "view"), JobController.getAnalytics);
router.get("/export", isAuthenticated, verifyPermission("jobManagement", "view"), JobController.exportJobs);
router.get("/recruiters", isAuthenticated, verifyPermission("jobManagement", "view"), AdminController.getRecruiterJobOverview);
router.get("/recruiters/:id", isAuthenticated, verifyPermission("jobManagement", "view"), AdminController.getRecruiterJobDetail);
router.get("/:id", isAuthenticated, verifyPermission("jobManagement", "view"), JobController.getJobById);
router.post("/", isAuthenticated, verifyPermission("jobManagement", "edit"), validateRequest(createJobSchema), JobController.createJob);
router.put("/:id", isAuthenticated, verifyPermission("jobManagement", "edit"), validateRequest(updateJobSchema), JobController.updateJob);
router.delete("/:id", isAuthenticated, verifyPermission("jobManagement", "edit"), JobController.deleteJob);

module.exports = router;

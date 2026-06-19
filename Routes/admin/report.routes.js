const express = require("express");
const router = express.Router();
const ReportController = require("../../Controllers/ReportController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {authorizeRoles} = require("../../Middlewares/rbac");

router.use(isAuthenticated);
router.use(authorizeRoles("SUPER_ADMIN"));

router.get("/candidates", ReportController.getCandidateReport);
router.get("/revenue", ReportController.getRevenueReport);
router.get("/jobs", ReportController.getJobReport);
router.get("/payments", ReportController.getPaymentReport);
router.get("/monthly-registrations", ReportController.getMonthlyRegistrations);
router.get("/approval-rate", ReportController.getApprovalRate);
router.get("/export", ReportController.exportReport);

module.exports = router;

const express = require("express");
const router = express.Router();
const ReportController = require("../../Controllers/ReportController");
const { isAuthenticated } = require("../../Middlewares/adminAuth");
const { verifyPermission } = require("../../Middlewares/permissions");

// Reports are view-only aggregations — guarded by dashboard page access
router.get("/candidates",            isAuthenticated, verifyPermission("dashboard", "view"), ReportController.getCandidateReport);
router.get("/revenue",               isAuthenticated, verifyPermission("dashboard", "view"), ReportController.getRevenueReport);
router.get("/jobs",                  isAuthenticated, verifyPermission("dashboard", "view"), ReportController.getJobReport);
router.get("/payments",              isAuthenticated, verifyPermission("dashboard", "view"), ReportController.getPaymentReport);
router.get("/monthly-registrations", isAuthenticated, verifyPermission("dashboard", "view"), ReportController.getMonthlyRegistrations);
router.get("/approval-rate",         isAuthenticated, verifyPermission("dashboard", "view"), ReportController.getApprovalRate);
router.get("/export",                isAuthenticated, verifyPermission("dashboard", "view"), ReportController.exportReport);

module.exports = router;

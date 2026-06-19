const express = require("express");
const router = express.Router();

const authRoutes = require("./admin/auth.routes");
const dashboardRoutes = require("./admin/dashboard.routes");
const accountCreationRoutes = require("./admin/accountCreation.routes");
const candidateRoutes = require("./admin/candidate.routes");
const paymentRoutes = require("./admin/payment.routes");
const jobRoutes = require("./admin/job.routes");
const enquiryRoutes = require("./admin/enquiry.routes");
const settingsRoutes = require("./admin/settings.routes");
const subadminRoutes = require("./admin/subadmin.routes");
const supportRoutes = require("./admin/support.routes");
const recruiterRoutes = require("./admin/recruiter.routes");
const auditRoutes = require("./admin/audit.routes");
const notificationRoutes = require("./admin/notification.routes");
const reportRoutes = require("./admin/report.routes");

// Mount Admin sub-routers
router.use("/auth", authRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/account-creation-status", accountCreationRoutes);
router.use("/candidates", candidateRoutes);
router.use("/payments", paymentRoutes);
router.use("/jobs", jobRoutes);
router.use("/enquiries", enquiryRoutes);
router.use("/sub-admins", subadminRoutes);
router.use("/support-team", supportRoutes);
router.use("/hr-recruiters", recruiterRoutes);
router.use("/audit-logs", auditRoutes);
router.use("/notifications", notificationRoutes);
router.use("/reports", reportRoutes);

// Merge settings routes directly or support both /settings and root setting parameters
router.use("/settings", settingsRoutes);
// Direct mounts for specific specs:
// GET /api/admin/registration-fee
// PUT /api/admin/registration-fee
// GET /api/admin/website/stats
// PUT /api/admin/website/stats
router.use("/", settingsRoutes);

module.exports = router;
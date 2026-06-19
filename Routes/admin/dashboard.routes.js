const express = require("express");
const router = express.Router();
const DashboardController = require("../../Controllers/DashboardController");
const { isAuthenticated } = require("../../Middlewares/adminAuth");
const { verifyPermission } = require("../../Middlewares/permissions");

router.get("/", isAuthenticated, verifyPermission("dashboard", "view"), DashboardController.getSummary);
router.get("/stats", isAuthenticated, verifyPermission("dashboard", "view"), DashboardController.getStats);
router.get("/revenue", isAuthenticated, verifyPermission("dashboard", "view"), DashboardController.getRevenue);
router.get("/recent-activity", isAuthenticated, verifyPermission("dashboard", "view"), DashboardController.getRecentActivity);
router.get("/notifications", isAuthenticated, verifyPermission("dashboard", "view"), DashboardController.getNotifications);
router.get("/pending-actions", isAuthenticated, verifyPermission("dashboard", "view"), DashboardController.getPendingActions);

module.exports = router;

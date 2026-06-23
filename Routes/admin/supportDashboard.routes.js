const express = require("express");
const router = express.Router();
const supportDashboardController = require("../../Controllers/SupportDashboardController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {authorizeRoles} = require("../../Middlewares/rbac");

// Support Dashboard routes - accessible by SUPPORT_EXECUTIVE role
router.use(isAuthenticated);
router.use(authorizeRoles("SUPER_ADMIN", "SUPPORT_EXECUTIVE"));

router.get("/", supportDashboardController.getDashboardData);
router.post("/approve/:id", supportDashboardController.approveStudent);
router.post("/reject/:id", supportDashboardController.rejectStudent);

module.exports = router;
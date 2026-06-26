const express = require("express");
const router = express.Router();
const AuditLogController = require("../../Controllers/AuditLogController");
const { isAuthenticated } = require("../../Middlewares/adminAuth");
const { verifyPermission } = require("../../Middlewares/permissions");

// Audit logs are view-only — guarded by adminSetting page
router.get("/",    isAuthenticated, verifyPermission("adminSetting", "view"), AuditLogController.getLogs);
router.get("/:id", isAuthenticated, verifyPermission("adminSetting", "view"), AuditLogController.getLogById);

module.exports = router;

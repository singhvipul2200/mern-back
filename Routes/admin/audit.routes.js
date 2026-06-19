const express = require("express");
const router = express.Router();
const AuditLogController = require("../../Controllers/AuditLogController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {authorizeRoles} = require("../../Middlewares/rbac");

router.use(isAuthenticated);
router.use(authorizeRoles("SUPER_ADMIN"));

router.get("/", AuditLogController.getLogs);
router.get("/:id", AuditLogController.getLogById);

module.exports = router;

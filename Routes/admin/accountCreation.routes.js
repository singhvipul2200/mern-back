const express = require("express");
const router = express.Router();
const AccountCreationController = require("../../Controllers/AccountCreationController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {verifyPermission} = require("../../Middlewares/permissions");

router.get("/", isAuthenticated, verifyPermission("accountCreationStatus", "view"), AccountCreationController.getAccounts);
router.get("/stats", isAuthenticated, verifyPermission("accountCreationStatus", "view"), AccountCreationController.getStats);
router.get("/export", isAuthenticated, verifyPermission("accountCreationStatus", "view"), AccountCreationController.exportAccounts);
router.get("/:id", isAuthenticated, verifyPermission("accountCreationStatus", "view"), AccountCreationController.getAccountById);

module.exports = router;

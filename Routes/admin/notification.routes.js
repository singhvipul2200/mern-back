const express = require("express");
const router = express.Router();
const NotificationController = require("../../Controllers/NotificationController");
const { isAuthenticated } = require("../../Middlewares/adminAuth");
const { verifyPermission } = require("../../Middlewares/permissions");

router.get("/",          isAuthenticated, verifyPermission("dashboard", "view"), NotificationController.getNotifications);
router.get("/:id",       isAuthenticated, verifyPermission("dashboard", "view"), NotificationController.getNotificationById);
router.put("/read-all",  isAuthenticated, verifyPermission("dashboard", "view"), NotificationController.markAllAsRead);
router.put("/:id/read",  isAuthenticated, verifyPermission("dashboard", "view"), NotificationController.markAsRead);
router.delete("/:id",    isAuthenticated, verifyPermission("dashboard", "view"), NotificationController.deleteNotification);

module.exports = router;

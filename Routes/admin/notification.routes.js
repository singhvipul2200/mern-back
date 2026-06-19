const express = require("express");
const router = express.Router();
const NotificationController = require("../../Controllers/NotificationController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");

router.use(isAuthenticated);

router.get("/", NotificationController.getNotifications);
router.put("/read-all", NotificationController.markAllAsRead);
router.get("/:id", NotificationController.getNotificationById);
router.put("/:id/read", NotificationController.markAsRead);
router.delete("/:id", NotificationController.deleteNotification);

module.exports = router;

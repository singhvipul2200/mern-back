const NotificationService = require("../Services/NotificationService");

class NotificationController {
    async getNotifications(req, res) {
        try {
            const {page = 1, limit = 20, isRead = ""} = req.query;
            const result = await NotificationService.getNotifications(req.user.id, {page, limit, isRead});

            return res.status(200).json({
                success: true,
                message: "Notifications retrieved successfully",
                data: {
                    notifications: result.notifications,
                    total: result.total,
                    unreadCount: result.unreadCount,
                    page: Number(page),
                    limit: Number(limit),
                },
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve notifications: " + error.message,
            });
        }
    }

    async getNotificationById(req, res) {
        try {
            const notification = await NotificationService.getNotificationById(req.params.id, req.user.id);
            return res.status(200).json({
                success: true,
                message: "Notification details retrieved successfully",
                data: {notification},
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Notification not found",
            });
        }
    }

    async markAsRead(req, res) {
        try {
            const notification = await NotificationService.markAsRead(req.params.id, req.user.id);
            return res.status(200).json({
                success: true,
                message: "Notification marked as read",
                data: {notification},
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Notification not found",
            });
        }
    }

    async markAllAsRead(req, res) {
        try {
            const result = await NotificationService.markAllAsRead(req.user.id);
            return res.status(200).json({
                success: true,
                message: "All notifications marked as read",
                data: {modifiedCount: result.modifiedCount || 0},
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to mark notifications as read: " + error.message,
            });
        }
    }

    async deleteNotification(req, res) {
        try {
            await NotificationService.deleteNotification(req.params.id, req.user.id);
            return res.status(200).json({
                success: true,
                message: "Notification deleted successfully",
                data: {},
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Notification not found",
            });
        }
    }
}

module.exports = new NotificationController();

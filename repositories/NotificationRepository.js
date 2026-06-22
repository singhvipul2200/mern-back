const AdminNotification = require("../models/Notification");

class NotificationRepository {
    async create(notificationData) {
        return await AdminNotification.create(notificationData);
    }

    async findByRecipient(recipientId, {page = 1, limit = 20, isRead = ""} = {}) {
        const skip = (Number(page) - 1) * Number(limit);
        const filter = {recipient: recipientId};
        if (isRead !== "") {
            filter.isRead = isRead === "true" || isRead === true;
        }

        const [notifications, total, unreadCount] = await Promise.all([
            AdminNotification.find(filter)
                .sort({createdAt: -1})
                .skip(skip)
                .limit(Number(limit)),
            AdminNotification.countDocuments(filter),
            AdminNotification.countDocuments({recipient: recipientId, isRead: false}),
        ]);

        return {notifications, total, unreadCount};
    }

    async findById(id) {
        return await AdminNotification.findById(id);
    }

    async markAsRead(id) {
        return await AdminNotification.findByIdAndUpdate(id, {isRead: true}, {new: true});
    }

    async markAllAsRead(recipientId) {
        return await AdminNotification.updateMany({recipient: recipientId, isRead: false}, {isRead: true});
    }

    async delete(id) {
        return await AdminNotification.findByIdAndDelete(id);
    }
}

module.exports = new NotificationRepository();

const NotificationRepository = require("../repositories/NotificationRepository");
const mailSender = require("../Config/MailSender");

class NotificationService {
    async getNotifications(recipientId, params) {
        return await NotificationRepository.findByRecipient(recipientId, params);
    }

    async getNotificationById(id, recipientId) {
        const notification = await NotificationRepository.findById(id);
        if (!notification || String(notification.recipient) !== String(recipientId)) {
            throw new Error("Notification not found");
        }
        return notification;
    }

    async markAsRead(id, recipientId) {
        await this.getNotificationById(id, recipientId);
        return await NotificationRepository.markAsRead(id);
    }

    async markAllAsRead(recipientId) {
        return await NotificationRepository.markAllAsRead(recipientId);
    }

    async deleteNotification(id, recipientId) {
        await this.getNotificationById(id, recipientId);
        return await NotificationRepository.delete(id);
    }

    /**
     * General purpose notification dispatcher
     * @param {Object} payload
     * @param {string} payload.recipientId - ObjectId of recipient
     * @param {string} payload.recipientEmail - Email of recipient
     * @param {string} payload.recipientType - "AdminUser" | "StudentSignup"
     * @param {string} payload.title - Subject or short title
     * @param {string} payload.message - Notification body
     * @param {Array<string>} payload.channels - List of channels: "Email", "SMS", "In-App"
     */
    async send({recipientId, recipientEmail, recipientType, title, message, channels = ["In-App"]}) {
        for (const channel of channels) {
            try {
                // Create pending notification record
                const notifRecord = await NotificationRepository.create({
                    recipient: recipientId,
                    recipientModel: recipientType,
                    title,
                    message,
                    channel,
                    status: "PENDING",
                });

                if (channel === "Email" && recipientEmail) {
                    await mailSender(recipientEmail, title, `<p>${message}</p>`);
                    notifRecord.status = "SENT";
                    await notifRecord.save();
                } else if (channel === "SMS") {
                    // Stub SMS provider dispatch
                    console.log(`[SMS DISPATCH] To: ${recipientId}, MSG: ${message}`);
                    notifRecord.status = "SENT";
                    await notifRecord.save();
                } else if (channel === "In-App") {
                    notifRecord.status = "SENT";
                    await notifRecord.save();
                }
            } catch (error) {
                console.error(`Failed to send notification via ${channel}:`, error.message);
            }
        }
    }

    // Helper helpers for common event dispatches
    async notifyCandidateApproved(candidateId, candidateEmail, candidateName) {
        await this.send({
            recipientId: candidateId,
            recipientEmail: candidateEmail,
            recipientType: "StudentSignup",
            title: "🎉 Application Approved - HireEdge",
            message: `Dear ${candidateName}, your HireEdge registration application has been verified and APPROVED. You can now access full job search features.`,
            channels: ["Email", "In-App"],
        });
    }

    async notifyCandidateRejected(candidateId, candidateEmail, candidateName, comment) {
        await this.send({
            recipientId: candidateId,
            recipientEmail: candidateEmail,
            recipientType: "StudentSignup",
            title: "Application Status Update - HireEdge",
            message: `Dear ${candidateName}, your HireEdge application has been rejected for the following reason: ${comment || "Incomplete profile details"}. Please update your profile and try again.`,
            channels: ["Email", "In-App"],
        });
    }

    async notifyCandidateResubmissionRequested(candidateId, candidateName, comment) {
        await this.send({
            recipientId: candidateId,
            recipientType: "StudentSignup",
            title: "Profile Resubmission Requested - HireEdge",
            message: `Dear ${candidateName}, please update and resubmit your HireEdge profile. Reason: ${comment || "Additional information is required."}`,
            channels: ["In-App"],
        });
    }

    async notifyPaymentVerified(candidateId, candidateEmail, transactionId) {
        await this.send({
            recipientId: candidateId,
            recipientEmail: candidateEmail,
            recipientType: "StudentSignup",
            title: "💳 Payment Verified - HireEdge",
            message: `Thank you. Your registration payment for Transaction ID ${transactionId} has been verified successfully.`,
            channels: ["Email", "In-App"],
        });
    }

    async notifyEnquiryAssigned(executiveId, executiveEmail, enquiryId, companyName) {
        await this.send({
            recipientId: executiveId,
            recipientEmail: executiveEmail,
            recipientType: "AdminUser",
            title: "💼 New Corporate Enquiry Assigned",
            message: `A new corporate enquiry from ${companyName} (ID: ${enquiryId}) has been assigned to you. Please follow up.`,
            channels: ["Email", "In-App"],
        });
    }
}

module.exports = new NotificationService();

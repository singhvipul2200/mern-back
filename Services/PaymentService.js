const PaymentRepository = require("../Repositories/PaymentRepository");
const NotificationService = require("./NotificationService");
const AuditLogService = require("./AuditLogService");
const getRazorpayInstance = require("../RazorpayInstance");

class PaymentService {
    async getPayments(params) {
        return await PaymentRepository.findAndCountAll(params);
    }

    async getPaymentById(id) {
        const payment = await PaymentRepository.findById(id);
        if (!payment) {
            throw new Error("Payment record not found");
        }
        return payment;
    }

    async verifyPayment(id, {status, comments = ""}, adminUser, ipAddress = "") {
        if (!["SUCCESS", "FAILED"].includes(status)) {
            throw new Error("Invalid verification status. Must be SUCCESS or FAILED.");
        }

        const payment = await PaymentRepository.findById(id);
        if (!payment) {
            throw new Error("Payment record not found");
        }

        if (payment.paymentStatus !== "PENDING") {
            throw new Error(`Cannot verify payment with status: ${payment.paymentStatus}`);
        }

        const updatedPayment = await PaymentRepository.updateStatus(id, status, adminUser.id);
        const candidate = updatedPayment.candidate;

        // Log Audit
        await AuditLogService.log({
            actorId: adminUser.id,
            actorEmail: adminUser.email,
            action: "PAYMENT_VERIFICATION",
            module: "PaymentManagement",
            targetId: payment._id,
            details: {transactionId: payment.transactionId, status, comments},
            ipAddress,
        });

        if (status === "SUCCESS") {
            // Send payment verified email/in-app notification
            await NotificationService.notifyPaymentVerified(
                candidate._id,
                candidate.email,
                payment.transactionId
            );
        }

        return updatedPayment;
    }

    async processRefund(id, {reason}, adminUser, ipAddress = "") {
        if (!reason) {
            throw new Error("Refund reason is required");
        }

        const payment = await PaymentRepository.findById(id);
        if (!payment) {
            throw new Error("Payment record not found");
        }

        if (payment.paymentStatus !== "SUCCESS") {
            throw new Error("Only SUCCESS payments can be refunded");
        }

        const updatedPayment = await PaymentRepository.updateStatus(id, "REFUNDED", adminUser.id, reason);

        // Log Audit
        await AuditLogService.log({
            actorId: adminUser.id,
            actorEmail: adminUser.email,
            action: "PAYMENT_REFUND",
            module: "PaymentManagement",
            targetId: payment._id,
            details: {transactionId: payment.transactionId, reason},
            ipAddress,
        });

        // Notify candidate
        await NotificationService.send({
            recipientId: payment.candidate._id,
            recipientEmail: payment.candidate.email,
            recipientType: "StudentSignup",
            title: "💸 Payment Refunded - HireEdge",
            message: `Your payment of INR ${payment.amount} for Transaction ID ${payment.transactionId} has been refunded. Reason: ${reason}.`,
            channels: ["Email", "In-App"],
        });

        return updatedPayment;
    }

    async mockCreatePayment({candidateId, amount, transactionId}) {
        return await PaymentRepository.create({
            candidate: candidateId,
            amount,
            transactionId,
            paymentStatus: "PENDING",
        });
    }


    async createOrder({amount, currency = "INR"}) {
        return await getRazorpayInstance().orders.create({
            amount: amount * 100, // Amount in rupees
            currency: currency,
        });
    }
}

module.exports = new PaymentService();

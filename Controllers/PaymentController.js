const PaymentService = require("../Services/PaymentService");
const {sendCsv} = require("../Utils/csv");

class PaymentController {
    async getPayments(req, res, next) {
        try {
            const {page = 1, limit = 10, search = "", status = ""} = req.query;

            const result = await PaymentService.getPayments({
                page,
                limit,
                search,
                status,
            });

            return res.status(200).json({
                success: true,
                message: "Payment transaction history retrieved successfully",
                data: {
                    payments: result.payments,
                    total: result.total,
                    page: Number(page),
                    limit: Number(limit),
                },
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve payments: " + error.message,
            });
        }
    }

    async exportPayments(req, res, next) {
        try {
            const {search = "", status = ""} = req.query;
            const result = await PaymentService.getPayments({
                page: 1,
                limit: 100000,
                search,
                status,
            });

            return sendCsv(res, "payments.csv", result.payments, [
                {label: "Payment ID", value: (row) => row._id},
                {label: "Candidate Name", value: (row) => row.candidate?.fullName},
                {label: "Candidate Email", value: (row) => row.candidate?.email},
                {label: "Amount", value: (row) => row.amount},
                {label: "Transaction ID", value: (row) => row.transactionId},
                {label: "Status", value: (row) => row.paymentStatus},
                {label: "Verified By", value: (row) => row.verifiedBy?.email},
                {label: "Verified At", value: (row) => row.verifiedAt},
                {label: "Created At", value: (row) => row.createdAt},
            ]);
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to export payments: " + error.message,
            });
        }
    }

    async getPaymentById(req, res, next) {
        try {
            const {id} = req.params;
            const payment = await PaymentService.getPaymentById(id);

            return res.status(200).json({
                success: true,
                message: "Payment transaction details retrieved successfully",
                data: {
                    payment,
                },
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Payment transaction not found",
            });
        }
    }

    async verifyPayment(req, res, next) {
        try {
            const {id} = req.params;
            const {status, comments} = req.body;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            const updated = await PaymentService.verifyPayment(id, {status, comments}, req.user, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Payment transaction verified successfully",
                data: {
                    payment: updated,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Payment verification failed",
            });
        }
    }

    async refundPayment(req, res, next) {
        try {
            const {id} = req.params;
            const {reason} = req.body;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            const updated = await PaymentService.processRefund(id, {reason}, req.user, ipAddress);

            return res.status(200).json({
                success: true,
                message: "Refund processed successfully",
                data: {
                    payment: updated,
                },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to process refund",
            });
        }
    }
}

module.exports = new PaymentController();

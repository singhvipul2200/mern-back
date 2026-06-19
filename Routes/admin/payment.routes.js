const express = require("express");
const router = express.Router();
const PaymentController = require("../../Controllers/PaymentController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {verifyPermission} = require("../../Middlewares/permissions");
const {validateRequest} = require("../../Middlewares/validate");
const {paymentVerifySchema, paymentRefundSchema} = require("../../Validations/admin.validation");

router.get("/", isAuthenticated, verifyPermission("paymentManagement", "view"), PaymentController.getPayments);
router.get("/export", isAuthenticated, verifyPermission("paymentManagement", "view"), PaymentController.exportPayments);
router.get("/:id", isAuthenticated, verifyPermission("paymentManagement", "view"), PaymentController.getPaymentById);
router.put("/verify/:id", isAuthenticated, verifyPermission("paymentManagement", "edit"), validateRequest(paymentVerifySchema), PaymentController.verifyPayment);
router.post("/refund/:id", isAuthenticated, verifyPermission("paymentManagement", "edit"), validateRequest(paymentRefundSchema), PaymentController.refundPayment);

module.exports = router;

const express = require("express");
const router = express.Router();
const studentMiddleware = require("../Middlewares/student.middleware");
const StudentController = require("../Controllers/StudentController");

router.use(studentMiddleware);

router.post("/details", StudentController.saveDetails);
router.get("/profile", StudentController.getProfile);
router.get("/profile/details", StudentController.getDetails);

// Job applications
router.post("/apply-job/:jobId", StudentController.applyJob);
router.get("/applied-jobs", StudentController.getAppliedJobs);

// Security
router.put("/change-password", StudentController.changePassword);

// Payments
router.post("/payment/create-order", StudentController.createPaymentOrder);
router.post("/payment/verify", StudentController.verifyPayment);

module.exports = router;
const express = require("express");
const router = express.Router();
const studentMiddleware = require("../Middlewares/student.middleware");
const StudentController = require("../Controllers/StudentController");

router.use(studentMiddleware);

router.post("/details", StudentController.saveDetails);
router.get("/profile", StudentController.getProfile);
router.get("/profile/details", StudentController.getDetails);

// // ── Student Profile & Dashboard (protected) ───────────────
// router.get("/student/profile", authenticate, getProfile);
// router.get("/student/application-status", authenticate, getApplicationStatus);
// router.get("/student/applied-jobs", authenticate, getAppliedJobs);
// router.put("/student/change-password", authenticate, changePassword);
//
// router.post("/student/payment/create-order", authenticate, createPaymentOrder);
// router.post("/student/payment/verify", authenticate, verifyPayment);

module.exports = router;
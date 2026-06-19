const express = require("express");
const router = express.Router();

const {isAuthenticated} = require("../Middlewares/auth");
const {sendOtp, signUp, login} = require("../Controllers/AuthController");
const {
    savePersonalDetails,
    saveEducationDetails,
    saveExperienceDetails,
    saveCareerPreferences,
    submitApplication,
    getProfile,
    getApplicationStatus,
    getAppliedJobs,
    changePassword,
    createPaymentOrder,
    verifyPayment
} = require("../Controllers/StudentController");

// ── Auth ──────────────────────────────────────────────────
router.post("/auth/send-otp", sendOtp);
router.post("/auth/signup", signUp);
router.post("/auth/login", login);

// ── Student Onboarding (protected) ───────────────────────
router.post("/student/step1/personal", isAuthenticated, savePersonalDetails);
router.post("/student/step2/education", isAuthenticated, saveEducationDetails);
router.post("/student/step3/experience", isAuthenticated, saveExperienceDetails);
router.post("/student/step4/career", isAuthenticated, saveCareerPreferences);
router.post("/student/submit", isAuthenticated, submitApplication);

// ── Student Profile & Dashboard (protected) ───────────────
router.get("/student/profile", isAuthenticated, getProfile);
router.get("/student/application-status", isAuthenticated, getApplicationStatus);
router.get("/student/applied-jobs", isAuthenticated, getAppliedJobs);
router.put("/student/change-password", isAuthenticated, changePassword);

router.post("/student/payment/create-order", isAuthenticated, createPaymentOrder);
router.post("/student/payment/verify", isAuthenticated, verifyPayment);

module.exports = router;
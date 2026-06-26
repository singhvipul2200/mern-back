const express = require("express");
const router = express.Router();
const AuthController = require("../../Controllers/AuthController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {validateRequest} = require("../../Middlewares/validate");
const {loginSchema, changePasswordSchema} = require("../../Validations/admin.validation");

// router.post("/logout", isAuthenticated, AuthController.logout);
// router.post("/refresh", AuthController.refresh);
// router.put("/change-password", isAuthenticated, validateRequest(changePasswordSchema), AuthController.changePassword);
// router.get("/me", isAuthenticated, AuthController.getCurrentUser);
// router.get("/sessions", isAuthenticated, AuthController.getSessions);
// router.delete("/sessions", isAuthenticated, AuthController.revokeSessions);

router.post("/login", validateRequest(loginSchema), AuthController.adminLogin);

module.exports = router;

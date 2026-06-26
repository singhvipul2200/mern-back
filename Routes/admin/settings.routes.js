const express = require("express");
const router = express.Router();
const SettingsController = require("../../Controllers/SettingsController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {verifyPermission} = require("../../Middlewares/permissions");
const {validateRequest} = require("../../Middlewares/validate");
const {
    registrationFeeSchema,
    websiteMetricsSchema,
    profileUpdateSchema
} = require("../../Validations/admin.validation");

// Profile — guarded by adminSetting page
router.get("/profile",  isAuthenticated, verifyPermission("adminSetting", "view"), SettingsController.getProfile);
router.put("/profile",  isAuthenticated, verifyPermission("adminSetting", "edit"), validateRequest(profileUpdateSchema), SettingsController.updateProfile);

// Registration Fee — guarded by registrationFeeStatus page
router.get("/registration-fee", isAuthenticated, verifyPermission("registrationFeeStatus", "view"), SettingsController.getRegistrationFee);
router.put("/registration-fee", isAuthenticated, verifyPermission("registrationFeeStatus", "edit"), validateRequest(registrationFeeSchema), SettingsController.updateRegistrationFee);

// Website Metrics — guarded by websiteUpdates page
router.get("/website/stats", isAuthenticated, verifyPermission("websiteUpdates", "view"), SettingsController.getWebsiteMetrics);
router.put("/website/stats", isAuthenticated, verifyPermission("websiteUpdates", "edit"), validateRequest(websiteMetricsSchema), SettingsController.updateWebsiteMetrics);

module.exports = router;
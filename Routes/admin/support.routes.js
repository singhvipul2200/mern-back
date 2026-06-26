const express = require("express");
const router = express.Router();
const SupportController = require("../../Controllers/SupportController");
const { isAuthenticated } = require("../../Middlewares/adminAuth");
const { verifyPermission } = require("../../Middlewares/permissions");
const { validateRequest } = require("../../Middlewares/validate");
const { createSupportSchema, updateSupportSchema, toggleStatusSchema } = require("../../Validations/admin.validation");

router.get("/",    isAuthenticated, verifyPermission("adminSetting", "view"), SupportController.getSupportTeam);
router.get("/:id", isAuthenticated, verifyPermission("adminSetting", "view"), SupportController.getSupportMemberById);
router.post("/",   isAuthenticated, verifyPermission("adminSetting", "edit"), validateRequest(createSupportSchema), SupportController.createSupportMember);
router.put("/:id", isAuthenticated, verifyPermission("adminSetting", "edit"), validateRequest(updateSupportSchema), SupportController.updateSupportMember);
router.delete("/:id",       isAuthenticated, verifyPermission("adminSetting", "edit"), SupportController.deleteSupportMember);
router.put("/:id/status",   isAuthenticated, verifyPermission("adminSetting", "edit"), validateRequest(toggleStatusSchema), SupportController.toggleStatus);

module.exports = router;

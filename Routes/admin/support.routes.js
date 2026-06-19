const express = require("express");
const router = express.Router();
const SupportController = require("../../Controllers/SupportController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {authorizeRoles} = require("../../Middlewares/rbac");
const {validateRequest} = require("../../Middlewares/validate");
const {
    createSupportSchema,
    updateSupportSchema,
    toggleStatusSchema,
} = require("../../Validations/admin.validation");

// Strictly restricted to SUPER_ADMIN
router.use(isAuthenticated);
router.use(authorizeRoles("SUPER_ADMIN"));

router.get("/", SupportController.getSupportTeam);
router.get("/:id", SupportController.getSupportMemberById);
router.post("/", validateRequest(createSupportSchema), SupportController.createSupportMember);
router.put("/:id", validateRequest(updateSupportSchema), SupportController.updateSupportMember);
router.delete("/:id", SupportController.deleteSupportMember);
router.put("/:id/status", validateRequest(toggleStatusSchema), SupportController.toggleStatus);

module.exports = router;
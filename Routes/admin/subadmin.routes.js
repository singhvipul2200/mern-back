const express = require("express");
const router = express.Router();
const SubAdminController = require("../../Controllers/SubAdminController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {authorizeRoles} = require("../../Middlewares/rbac");
const {validateRequest} = require("../../Middlewares/validate");
const {
    createSubAdminSchema,
    updateSubAdminSchema,
    toggleStatusSchema,
    updateAccessControlSchema,
} = require("../../Validations/admin.validation");

// All routes here are strictly restricted to SUPER_ADMIN
router.use(isAuthenticated);
router.use(authorizeRoles("SUPER_ADMIN"));

router.get("/", SubAdminController.getSubAdmins);
router.get("/stats", SubAdminController.getStats);
router.get("/export", SubAdminController.exportSubAdmins);
router.get("/:id", SubAdminController.getSubAdminById);
router.post("/", validateRequest(createSubAdminSchema), SubAdminController.createSubAdmin);
router.put("/:id", validateRequest(updateSubAdminSchema), SubAdminController.updateSubAdmin);
router.delete("/:id", SubAdminController.deleteSubAdmin);
router.put("/:id/status", validateRequest(toggleStatusSchema), SubAdminController.toggleStatus);
router.put("/:id/access-control", validateRequest(updateAccessControlSchema), SubAdminController.updateAccessControl);

module.exports = router;

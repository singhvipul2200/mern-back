const express = require("express");
const router = express.Router();
const RecruiterController = require("../../Controllers/RecruiterController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {authorizeRoles} = require("../../Middlewares/rbac");
const {validateRequest} = require("../../Middlewares/validate");
const {
    createRecruiterSchema,
    updateRecruiterSchema,
    toggleStatusSchema,
    updateRecruiterPermissionsSchema,
} = require("../../Validations/admin.validation");

// Strictly restricted to SUPER_ADMIN
router.use(isAuthenticated);
router.use(authorizeRoles("SUPER_ADMIN"));

router.get("/", RecruiterController.getRecruiters);
router.get("/:id", RecruiterController.getRecruiterById);
router.post("/", validateRequest(createRecruiterSchema), RecruiterController.createRecruiter);
router.put("/:id", validateRequest(updateRecruiterSchema), RecruiterController.updateRecruiter);
router.delete("/:id", RecruiterController.deleteRecruiter);
router.put("/:id/status", validateRequest(toggleStatusSchema), RecruiterController.toggleStatus);
router.put("/:id/permissions", validateRequest(updateRecruiterPermissionsSchema), RecruiterController.updatePermissions);

module.exports = router;

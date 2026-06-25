const express = require("express");
const router = express.Router();
const EnquiryController = require("../../Controllers/EnquiryController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {verifyPermission} = require("../../Middlewares/permissions");
const {validateRequest} = require("../../Middlewares/validate");
const {enquiryUpdateSchema, enquiryNoteSchema} = require("../../Validations/admin.validation");

// Dashboard stats
router.get("/stats", isAuthenticated, verifyPermission("companyEnquiries", "view"), EnquiryController.getDashboardStats);

// List and export
router.get("/", isAuthenticated, verifyPermission("companyEnquiries", "view"), EnquiryController.getEnquiries);
router.get("/export", isAuthenticated, verifyPermission("companyEnquiries", "view"), EnquiryController.exportEnquiries);

// Individual enquiry operations
router.get("/:id", isAuthenticated, verifyPermission("companyEnquiries", "view"), EnquiryController.getEnquiryById);
router.put("/:id", isAuthenticated, verifyPermission("companyEnquiries", "edit"), validateRequest(enquiryUpdateSchema), EnquiryController.updateEnquiry);
router.post("/:id/notes", isAuthenticated, verifyPermission("companyEnquiries", "edit"), validateRequest(enquiryNoteSchema), EnquiryController.addNote);

module.exports = router;

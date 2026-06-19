const express = require("express");
const router = express.Router();
const CandidateController = require("../../Controllers/CandidateController");
const {isAuthenticated} = require("../../Middlewares/adminAuth");
const {verifyPermission} = require("../../Middlewares/permissions");
const {validateRequest} = require("../../Middlewares/validate");
const {candidateReviewSchema} = require("../../Validations/admin.validation");

router.get("/", isAuthenticated, verifyPermission("accountReviewStatus", "view"), CandidateController.getCandidates);
router.get("/export", isAuthenticated, verifyPermission("accountReviewStatus", "view"), CandidateController.exportCandidates);
router.get("/:id", isAuthenticated, verifyPermission("accountReviewStatus", "view"), CandidateController.getCandidateById);
router.put("/approve/:id", isAuthenticated, verifyPermission("accountReviewStatus", "edit"), validateRequest(candidateReviewSchema), CandidateController.approveCandidate);
router.put("/reject/:id", isAuthenticated, verifyPermission("accountReviewStatus", "edit"), validateRequest(candidateReviewSchema), CandidateController.rejectCandidate);
router.put("/request-resubmission/:id", isAuthenticated, verifyPermission("accountReviewStatus", "edit"), validateRequest(candidateReviewSchema), CandidateController.requestResubmission);

module.exports = router;

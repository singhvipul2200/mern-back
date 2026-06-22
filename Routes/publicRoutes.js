const express = require('express');
const router = express.Router();
const { getWebsiteMetrics } = require('../Controllers/PublicController');
const { getAllJobs, getJobById } = require("../Controllers/JobController.HR");
const RecruiterRegistrationController = require("../Controllers/RecruiterRegistrationController");
const { validateRequest } = require("../Middlewares/validate");
const websiteValidation = require("../Middlewares/websiteValidation");
const { recruiterRegistrationSchema } = require("../Validations/admin.validation");

router.get("/website-metrics", getWebsiteMetrics);
router.get("/jobs", getAllJobs);
router.get("/jobs/:id", getJobById);
// Temporary debug route to inspect incoming requests for recruiter registration
router.post("/recruiter-registration-debug", (req, res) => {
	console.log('DEBUG recruiter-registration-debug', {
		method: req.method,
		url: req.originalUrl,
		headers: req.headers,
		body: req.body,
	});
	return res.status(200).json({ success: true, message: 'Debug route reached', body: req.body });
});
router.post(
	"/recruiter-registration",
	websiteValidation,
	validateRequest(recruiterRegistrationSchema),
	RecruiterRegistrationController.submitRegistration
); // for registration

module.exports = router;

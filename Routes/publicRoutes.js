const express = require('express');
const router = express.Router();
const {getWebsiteMetrics} = require('../Controllers/PublicController');
const {getAllJobs, getJobById} = require("../Controllers/JobController.HR");

router.get("/website-metrics", getWebsiteMetrics);
router.get("/jobs", getAllJobs);
router.get("/jobs/:id", getJobById);

module.exports = router;
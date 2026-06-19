const express = require("express");
const router = express.Router();
const supportDashboardController = require("../../Controllers/SupportDashboardController");

// TODO: needs to fix it
function isAuthenticated(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authorization token missing",
        });
    }

    const token = authHeader.substring(7);

    console.log("Token: ", token);

    next();
}

router.get("/", isAuthenticated, supportDashboardController.getDashboardData);
router.post("/approve", isAuthenticated, supportDashboardController.approveStudent);
router.post("/reject", isAuthenticated, supportDashboardController.rejectStudent);

module.exports = router;
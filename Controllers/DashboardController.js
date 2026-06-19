const DashboardService = require("../Services/DashboardService");

class DashboardController {
    async getSummary(req, res, next) {
        try {
            const summary = await DashboardService.getDashboardSummary();
            return res.status(200).json({
                success: true,
                message: "Dashboard summary retrieved successfully",
                data: summary,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve dashboard summary: " + error.message,
            });
        }
    }

    async getStats(req, res, next) {
        try {
            const stats = await DashboardService.getStats();
            return res.status(200).json({
                success: true,
                message: "Dashboard stats retrieved successfully",
                data: stats,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve dashboard stats: " + error.message,
            });
        }
    }

    async getRevenue(req, res, next) {
        try {
            const revenue = await DashboardService.getRevenue();
            return res.status(200).json({
                success: true,
                message: "Revenue dashboard data retrieved successfully",
                data: revenue,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve revenue data: " + error.message,
            });
        }
    }

    async getRecentActivity(req, res, next) {
        try {
            const {limit = 10} = req.query;
            const activity = await DashboardService.getRecentActivity({limit});
            return res.status(200).json({
                success: true,
                message: "Dashboard recent activity retrieved successfully",
                data: {activity},
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve dashboard recent activity: " + error.message,
            });
        }
    }

    async getNotifications(req, res, next) {
        try {
            const {limit = 10} = req.query;
            const data = await DashboardService.getNotifications(req.user.id, {limit});
            return res.status(200).json({
                success: true,
                message: "Dashboard notifications retrieved successfully",
                data,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve dashboard notifications: " + error.message,
            });
        }
    }

    async getPendingActions(req, res, next) {
        try {
            const pendingActions = await DashboardService.getPendingActions();
            return res.status(200).json({
                success: true,
                message: "Dashboard pending actions retrieved successfully",
                data: pendingActions,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve dashboard pending actions: " + error.message,
            });
        }
    }
}

module.exports = new DashboardController();

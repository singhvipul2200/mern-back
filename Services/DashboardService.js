const StudentDetails = require("../models/studentDetails");
const Job = require("../models/Job");
const CompanyEnquiry = require("../models/CompanyEnquiry");
const Payment = require("../models/Payment");
const AuditLogRepository = require("../repositories/AuditLogRepository");
const NotificationRepository = require("../repositories/NotificationRepository");

class DashboardService {
    async getDashboardSummary() {
        const [stats, revenue, monthlyStats] = await Promise.all([
            this.getStats(),
            this.getRevenue(),
            this.getMonthlyAnalytics(),
        ]);

        return {
            stats,
            revenue,
            monthlyStats,
        };
    }

    async getStats() {
        // 1. Candidate statistics aggregation
        const candidateStats = await StudentDetails.aggregate([
            {
                $group: {
                    _id: "$applicationStatus",
                    count: {$sum: 1},
                },
            },
        ]);

        let totalCandidates = 0;
        let approvedCandidates = 0;
        let rejectedCandidates = 0;
        let pendingReviews = 0;

        candidateStats.forEach((stat) => {
            totalCandidates += stat.count;
            if (stat._id === "Approved") approvedCandidates = stat.count;
            else if (stat._id === "Rejected") rejectedCandidates = stat.count;
            else if (stat._id === "Pending" || stat._id === "Under Review") pendingReviews += stat.count;
        });

        // 2. Count jobs
        const totalJobs = await Job.countDocuments({isDeleted: {$ne: true}});

        // 3. Count enquiries
        const totalEnquiries = await CompanyEnquiry.countDocuments();

        return {
            totalCandidates,
            approvedCandidates,
            rejectedCandidates,
            pendingReviews,
            totalJobs,
            totalEnquiries,
        };
    }

    async getRevenue() {
        // 1. Total revenue aggregation
        const totalRevenueAggregation = await Payment.aggregate([
            {
                $match: {paymentStatus: "SUCCESS"},
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: {$sum: "$amount"},
                },
            },
        ]);

        const totalRevenue = totalRevenueAggregation.length > 0 ? totalRevenueAggregation[0].totalRevenue : 0;

        // 2. Monthly revenue trend aggregation
        const monthlyRevenue = await Payment.aggregate([
            {
                $match: {paymentStatus: "SUCCESS"},
            },
            {
                $group: {
                    _id: {
                        year: {$year: "$createdAt"},
                        month: {$month: "$createdAt"},
                    },
                    revenue: {$sum: "$amount"},
                    transactions: {$sum: 1},
                },
            },
            {
                $sort: {"_id.year": -1, "_id.month": -1},
            },
            {
                $limit: 12,
            },
        ]);

        // Format output
        const revenueHistory = monthlyRevenue.map((item) => ({
            year: item._id.year,
            month: item._id.month,
            revenue: item.revenue,
            transactions: item.transactions,
        }));

        return {
            totalRevenue,
            revenueHistory,
        };
    }

    async getMonthlyAnalytics() {
        // Aggregation for monthly signups (candidates)
        const monthlyCandidates = await StudentDetails.aggregate([
            {
                $group: {
                    _id: {
                        year: {$year: "$createdAt"},
                        month: {$month: "$createdAt"},
                    },
                    count: {$sum: 1},
                },
            },
            {$sort: {"_id.year": -1, "_id.month": -1}},
            {$limit: 6},
        ]);

        // Aggregation for monthly jobs posted
        const monthlyJobs = await Job.aggregate([
            {
                $match: {isDeleted: {$ne: true}},
            },
            {
                $group: {
                    _id: {
                        year: {$year: "$createdAt"},
                        month: {$month: "$createdAt"},
                    },
                    count: {$sum: 1},
                },
            },
            {$sort: {"_id.year": -1, "_id.month": -1}},
            {$limit: 6},
        ]);

        // Map stats to months
        const candidateHistory = monthlyCandidates.map((c) => ({
            year: c._id.year,
            month: c._id.month,
            count: c.count,
        }));

        const jobHistory = monthlyJobs.map((j) => ({
            year: j._id.year,
            month: j._id.month,
            count: j.count,
        }));

        return {
            candidateHistory,
            jobHistory,
        };
    }

    async getRecentActivity({limit = 10} = {}) {
        const result = await AuditLogRepository.findAndCountAll({
            page: 1,
            limit,
        });

        return result.logs;
    }

    async getNotifications(adminUserId, {limit = 10} = {}) {
        const result = await NotificationRepository.findByRecipient(adminUserId, {
            page: 1,
            limit,
        });

        return {
            notifications: result.notifications,
            unreadCount: result.unreadCount,
        };
    }

    async getPendingActions() {
        const [
            pendingCandidates,
            pendingPayments,
            newEnquiries,
            draftJobs,
        ] = await Promise.all([
            StudentDetails.countDocuments({applicationStatus: {$in: ["Pending", "Under Review"]}}),
            Payment.countDocuments({paymentStatus: "PENDING"}),
            CompanyEnquiry.countDocuments({status: "NEW"}),
            Job.countDocuments({status: "DRAFT", isDeleted: {$ne: true}}),
        ]);

        return {
            pendingCandidates,
            pendingPayments,
            newEnquiries,
            draftJobs,
            totalPendingActions: pendingCandidates + pendingPayments + newEnquiries + draftJobs,
        };
    }
}

module.exports = new DashboardService();

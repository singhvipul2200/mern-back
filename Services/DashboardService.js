const StudentDetails = require("../Models/studentDetails");
const Job = require("../Models/Job");
const CompanyEnquiry = require("../Models/CompanyEnquiry");
const Payment = require("../Models/Payment");
const AuditLogRepository = require("../Repositories/AuditLogRepository");
const NotificationRepository = require("../Repositories/NotificationRepository");
const User = require("../Models/User");
const StudentAccount = require("../Models/StudentAccount");

class AdminDashboardService {
    // async getDashboardSummary() {
    //     const [stats, revenue, monthlyStats] = await Promise.all([
    //         this.getStats(),
    //         this.getRevenue(),
    //         this.getMonthlyAnalytics(),
    //     ]);
    //
    //     return {
    //         stats,
    //         revenue,
    //         monthlyStats,
    //     };
    // }

    async getDashboardSummary() {
        const currentDate = new Date();
        const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        const startOfLastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
        const endOfLastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);

        // ── Stat card counts ──────────────────────────────────────────
        const [
            totalAccounts,
            lastMonthAccounts,
            totalActive,
            lastMonthActive,
            totalRejected,
            lastMonthRejected,
        ] = await Promise.all([
            User.countDocuments({role: "STUDENT"}),
            User.countDocuments({role: "STUDENT", createdAt: {$lt: startOfMonth}}),
            StudentAccount.countDocuments({applicationStatus: "ACTIVE"}),
            StudentAccount.countDocuments({
                applicationStatus: "ACTIVE",
                updatedAt: {$gte: startOfLastMonth, $lte: endOfLastMonth}
            }),
            StudentAccount.countDocuments({applicationStatus: "REJECTED"}),
            StudentAccount.countDocuments({
                applicationStatus: "REJECTED",
                updatedAt: {$gte: startOfLastMonth, $lte: endOfLastMonth}
            }),
        ]);

        const accountStats = await StudentAccount.aggregate([
            {
                $group: {
                    _id: "$applicationStatus",
                    count: {$sum: 1},
                },
            },
        ]);

        const statusMap = {};
        accountStats.forEach(s => {
            statusMap[s._id] = s.count;
        });

        const totalIncompleteProfile = await StudentAccount.countDocuments({profileCompleted: false});
        const totalPendingReview = statusMap["PENDING_REVIEW"] || 0;
        const totalPendingPayment = statusMap["PENDING_PAYMENT"] || 0;
        const totalExpired = await StudentAccount.countDocuments({
            "subscription.status": "INACTIVE",
            "subscription.endDate": {$lt: currentDate},
            applicationStatus: "ACTIVE",
        });

        // ── Revenue ───────────────────────────────────────────────────
        const revenueAgg = await StudentAccount.aggregate([
            {$match: {"subscription.lastPaymentAmount": {$exists: true}}},
            {
                $group: {
                    _id: null,
                    total: {$sum: "$subscription.lastPaymentAmount"},
                },
            },
        ]);
        const totalRevenue = revenueAgg[0]?.total || 0;

        // ── Monthly trends (12 months) ────────────────────────────────
        const year = currentDate.getFullYear();

        const monthlyAccounts = await User.aggregate([
            {$match: {role: "STUDENT", createdAt: {$gte: new Date(`${year}-01-01`)}}},
            {$group: {_id: {$month: "$createdAt"}, count: {$sum: 1}}},
        ]);

        const monthlyCompletions = await StudentAccount.aggregate([
            {$match: {profileCompleted: true, updatedAt: {$gte: new Date(`${year}-01-01`)}}},
            {$group: {_id: {$month: "$updatedAt"}, count: {$sum: 1}}},
        ]);

        const monthlyRevenue = await StudentAccount.aggregate([
            {
                $match: {
                    "subscription.lastPaymentAmount": {$exists: true},
                    "subscription.startDate": {$gte: new Date(`${year}-01-01`)},
                },
            },
            {
                $group: {
                    _id: {$month: "$subscription.startDate"},
                    total: {$sum: "$subscription.lastPaymentAmount"},
                },
            },
        ]);

        // Fill all 12 months (missing months = 0)
        const fillMonths = (agg, valueKey = "count") => {
            const map = {};
            agg.forEach(d => {
                map[d._id] = d[valueKey];
            });
            return Array.from({length: 12}, (_, i) => map[i + 1] || 0);
        };

        // ── Donut: registered vs payment done ────────────────────────
        const registeredAccount = totalAccounts;
        const paymentDone = statusMap["ACTIVE"] || 0;

        return {
            stats: {
                totalAccounts,
                totalIncompleteProfile,
                totalPendingReview,
                totalPendingPayment,
                totalRejected,
                totalActive,
                totalExpired,
                totalRevenue,
            },
            trends: {
                accountCreation: fillMonths(monthlyAccounts),
                registrationCompletion: fillMonths(monthlyCompletions),
                monthlyRevenue: fillMonths(monthlyRevenue, "total"),
            },
            applicationReviewStatus: {
                total: registeredAccount,
                registeredAccount,
                paymentDone,
            },
        };
    }

    async getMonthlyAnalytics() {
        // Monthly new students (User where role is STUDENT)
        const monthlyCandidates = await User.aggregate([
            {$match: {role: "STUDENT"}},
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

        const monthlyJobs = await Job.aggregate([
            {$match: {isDeleted: {$ne: true}}},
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

        return {candidateHistory, jobHistory};
    }

    async getStats() {
        // Total students from User collection
        const totalCandidates = await User.countDocuments({role: "STUDENT"});

        // Application status breakdown from StudentAccount
        const accountStats = await StudentAccount.aggregate([
            {
                $group: {
                    _id: "$applicationStatus",
                    count: {$sum: 1},
                },
            },
        ]);

        let approvedCandidates = 0;
        let rejectedCandidates = 0;
        let pendingReviews = 0;

        accountStats.forEach((stat) => {
            if (stat._id === "ACTIVE") approvedCandidates = stat.count;
            else if (stat._id === "REJECTED") rejectedCandidates = stat.count;
            else if (
                stat._id === "PENDING_REVIEW" ||
                stat._id === "PENDING_PAYMENT"
            ) pendingReviews += stat.count;
        });

        const totalJobs = await Job.countDocuments({isDeleted: {$ne: true}});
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

module.exports = new AdminDashboardService();

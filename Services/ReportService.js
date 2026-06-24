const StudentDetails = require("../Models/studentDetails");
const Payment = require("../Models/Payment");
const Job = require("../Models/Job");
const CompanyEnquiry = require("../Models/CompanyEnquiry");

class ReportService {
    async getCandidateReport() {
        const [statusBreakdown, totalCandidates] = await Promise.all([
            StudentDetails.aggregate([
                {$group: {_id: "$applicationStatus", count: {$sum: 1}}},
                {$sort: {count: -1}},
            ]),
            StudentDetails.countDocuments(),
        ]);

        return {
            totalCandidates,
            statusBreakdown: statusBreakdown.map((item) => ({
                status: item._id || "Unknown",
                count: item.count,
            })),
        };
    }

    async getRevenueReport() {
        const [total, monthly] = await Promise.all([
            Payment.aggregate([
                {$match: {paymentStatus: "SUCCESS"}},
                {$group: {_id: null, totalRevenue: {$sum: "$amount"}, transactions: {$sum: 1}}},
            ]),
            Payment.aggregate([
                {$match: {paymentStatus: "SUCCESS"}},
                {
                    $group: {
                        _id: {year: {$year: "$createdAt"}, month: {$month: "$createdAt"}},
                        revenue: {$sum: "$amount"},
                        transactions: {$sum: 1},
                    },
                },
                {$sort: {"_id.year": -1, "_id.month": -1}},
                {$limit: 12},
            ]),
        ]);

        return {
            totalRevenue: total[0]?.totalRevenue || 0,
            totalTransactions: total[0]?.transactions || 0,
            monthlyRevenue: monthly.map((item) => ({
                year: item._id.year,
                month: item._id.month,
                revenue: item.revenue,
                transactions: item.transactions,
            })),
        };
    }

    async getJobReport() {
        const [statusBreakdown, totals] = await Promise.all([
            Job.aggregate([
                {$match: {isDeleted: {$ne: true}}},
                {$group: {_id: "$status", count: {$sum: 1}, applications: {$sum: "$applicationCount"}}},
            ]),
            Job.aggregate([
                {$match: {isDeleted: {$ne: true}}},
                {$group: {_id: null, totalJobs: {$sum: 1}, totalApplications: {$sum: "$applicationCount"}}},
            ]),
        ]);

        return {
            totalJobs: totals[0]?.totalJobs || 0,
            totalApplications: totals[0]?.totalApplications || 0,
            statusBreakdown: statusBreakdown.map((item) => ({
                status: item._id || "Unknown",
                count: item.count,
                applications: item.applications,
            })),
        };
    }

    async getPaymentReport() {
        const statusBreakdown = await Payment.aggregate([
            {
                $group: {
                    _id: "$paymentStatus",
                    count: {$sum: 1},
                    amount: {$sum: "$amount"},
                },
            },
            {$sort: {count: -1}},
        ]);

        return {
            statusBreakdown: statusBreakdown.map((item) => ({
                status: item._id || "Unknown",
                count: item.count,
                amount: item.amount,
            })),
        };
    }

    async getMonthlyRegistrations() {
        const registrations = await StudentDetails.aggregate([
            {
                $group: {
                    _id: {year: {$year: "$createdAt"}, month: {$month: "$createdAt"}},
                    count: {$sum: 1},
                },
            },
            {$sort: {"_id.year": -1, "_id.month": -1}},
            {$limit: 12},
        ]);

        return {
            registrations: registrations.map((item) => ({
                year: item._id.year,
                month: item._id.month,
                count: item.count,
            })),
        };
    }

    async getApprovalRate() {
        const [total, approved, rejected, enquiries] = await Promise.all([
            StudentDetails.countDocuments(),
            StudentDetails.countDocuments({applicationStatus: "Approved"}),
            StudentDetails.countDocuments({applicationStatus: "Rejected"}),
            CompanyEnquiry.countDocuments(),
        ]);

        return {
            totalCandidates: total,
            approvedCandidates: approved,
            rejectedCandidates: rejected,
            approvalRate: total ? Number(((approved / total) * 100).toFixed(2)) : 0,
            rejectionRate: total ? Number(((rejected / total) * 100).toFixed(2)) : 0,
            totalEnquiries: enquiries,
        };
    }
}

module.exports = new ReportService();

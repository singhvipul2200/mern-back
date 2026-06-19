const ReportService = require("../Services/ReportService");
const {sendCsv} = require("../Utils/csv");

const respond = async (res, message, getter) => {
    try {
        const data = await getter();
        return res.status(200).json({
            success: true,
            message,
            data,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to retrieve report",
        });
    }
};

class ReportController {
    async getCandidateReport(req, res) {
        return await respond(res, "Candidate report retrieved successfully", () => ReportService.getCandidateReport());
    }

    async getRevenueReport(req, res) {
        return await respond(res, "Revenue report retrieved successfully", () => ReportService.getRevenueReport());
    }

    async getJobReport(req, res) {
        return await respond(res, "Job report retrieved successfully", () => ReportService.getJobReport());
    }

    async getPaymentReport(req, res) {
        return await respond(res, "Payment report retrieved successfully", () => ReportService.getPaymentReport());
    }

    async getMonthlyRegistrations(req, res) {
        return await respond(res, "Monthly registration report retrieved successfully", () => ReportService.getMonthlyRegistrations());
    }

    async getApprovalRate(req, res) {
        return await respond(res, "Approval rate report retrieved successfully", () => ReportService.getApprovalRate());
    }

    async exportReport(req, res) {
        try {
            const {type = "candidates"} = req.query;
            const reportMap = {
                candidates: {
                    filename: "candidate-report.csv",
                    getter: () => ReportService.getCandidateReport(),
                    rows: (data) => data.statusBreakdown,
                    columns: [
                        {label: "Status", value: (row) => row.status},
                        {label: "Count", value: (row) => row.count},
                    ],
                },
                revenue: {
                    filename: "revenue-report.csv",
                    getter: () => ReportService.getRevenueReport(),
                    rows: (data) => data.monthlyRevenue,
                    columns: [
                        {label: "Year", value: (row) => row.year},
                        {label: "Month", value: (row) => row.month},
                        {label: "Revenue", value: (row) => row.revenue},
                        {label: "Transactions", value: (row) => row.transactions},
                    ],
                },
                jobs: {
                    filename: "job-report.csv",
                    getter: () => ReportService.getJobReport(),
                    rows: (data) => data.statusBreakdown,
                    columns: [
                        {label: "Status", value: (row) => row.status},
                        {label: "Count", value: (row) => row.count},
                        {label: "Applications", value: (row) => row.applications},
                    ],
                },
                payments: {
                    filename: "payment-report.csv",
                    getter: () => ReportService.getPaymentReport(),
                    rows: (data) => data.statusBreakdown,
                    columns: [
                        {label: "Status", value: (row) => row.status},
                        {label: "Count", value: (row) => row.count},
                        {label: "Amount", value: (row) => row.amount},
                    ],
                },
            };

            const config = reportMap[type];
            if (!config) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid report type. Use candidates, revenue, jobs, or payments.",
                });
            }

            const data = await config.getter();
            return sendCsv(res, config.filename, config.rows(data), config.columns);
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to export report: " + error.message,
            });
        }
    }

}

module.exports = new ReportController();

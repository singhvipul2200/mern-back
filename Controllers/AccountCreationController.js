const AccountCreationService = require("../Services/AccountCreationService");
const {sendCsv} = require("../Utils/csv");

class AccountCreationController {
    async getAccounts(req, res) {
        try {
            const {
                page = 1,
                limit = 10,
                search = "",
                status = "",
                sortBy = "createdAt",
                sortOrder = "desc",
            } = req.query;

            const result = await AccountCreationService.getAccounts({
                page,
                limit,
                search,
                status,
                sortBy,
                sortOrder,
            });

            return res.status(200).json({
                success: true,
                message: "Account creation status list retrieved successfully",
                data: {
                    accounts: result.accounts,
                    total: result.total,
                    page: Number(page),
                    limit: Number(limit),
                },
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve account creation status list: " + error.message,
            });
        }
    }

    async getAccountById(req, res) {
        try {
            const account = await AccountCreationService.getAccountById(req.params.id);
            return res.status(200).json({
                success: true,
                message: "Account creation status details retrieved successfully",
                data: {account},
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Student account not found",
            });
        }
    }

    async getStats(req, res) {
        try {
            const stats = await AccountCreationService.getStats();
            return res.status(200).json({
                success: true,
                message: "Account creation status statistics retrieved successfully",
                data: stats,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve account creation status statistics: " + error.message,
            });
        }
    }

    async exportAccounts(req, res) {
        try {
            const {search = "", status = ""} = req.query;
            const result = await AccountCreationService.getAccounts({
                page: 1,
                limit: 100000,
                search,
                status,
            });

            return sendCsv(res, "account-creation-status.csv", result.accounts, [
                {label: "Student ID", value: (row) => row._id},
                {label: "Full Name", value: (row) => row.fullName},
                {label: "Email", value: (row) => row.email},
                {label: "Account Type", value: (row) => row.accountType},
                {label: "Status", value: (row) => row.accountCreationStatus},
                {label: "Profile Completed", value: (row) => Boolean(row.additionalDetails?.profileCompleted)},
                {label: "Registered On", value: (row) => row.createdAt},
            ]);
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to export account creation status data: " + error.message,
            });
        }
    }
}

module.exports = new AccountCreationController();

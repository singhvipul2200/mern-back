const UserService = require("../Services/UserService");
const WebMetrics = require("../Models/WebsiteMetric");

class UserController {
    async createUser(req, res) {
        try {
            const user = await UserService.createUser(req.body);

            return res.status(201).json({
                success: true,
                message: "User created successfully",
                data: {user},
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }

    async getUsers(req, res) {

        const users =
            await UserService.getUsers();

        return res.status(200).json({
            success: true,
            data: {users},
        });
    }

    async updateMetrics(req, res) {
        const {
            activeJobs, successPlacements, hiringCompanies, successRate,
            employerCommunications, successClientSatisfaction
        } = req.body;

        await WebMetrics.create({
            activeJobs, successPlacements, hiringCompanies,
            employerCommunications, successClientSatisfaction, successRate,
        });

        const [latest, history] = await Promise.all([
            WebMetrics.findOne().sort({createdAt: -1}),
            WebMetrics.find().sort({createdAt: -1})
        ]);

        return res.status(200).json({latest, history});
    }

    async getMetrics(req, res) {
        const [latest, history] = await Promise.all([
            WebMetrics.findOne().sort({createdAt: -1}),
            WebMetrics.find().sort({createdAt: -1})
        ]);

        return res.status(200).json({latest, history});
    }
}

module.exports = new UserController();
const UserService = require("../Services/UserService");
const WebMetrics = require("../Models/WebsiteMetric");

class UserController {
    async createUser(req, res) {
        try {

            const user =
                await UserService.createUser(req.body);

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

    async updateMatrics(req, res) {
        const {
            successPlacements, hiringCompanies, employerCommunications,
            successClientSatisfaction
        } = req.body;

        let metrics = await WebMetrics.findOne();

        if (!metrics) {
            metrics = await WebMetrics.create({
                latest: {
                    successPlacements, hiringCompanies, employerCommunications,
                    successClientSatisfaction
                },
                history: [{
                    successPlacements, hiringCompanies, employerCommunications,
                    successClientSatisfaction
                }]
            });
            return res.status(200).json("OK");
        }

        metrics.latest = {
            successPlacements, hiringCompanies, employerCommunications,
            successClientSatisfaction
        }

        metrics.history?.push({
            successPlacements, hiringCompanies, employerCommunications,
            successClientSatisfaction
        });

        return res.status(200).json("OK");
    }
}

module.exports = new UserController();
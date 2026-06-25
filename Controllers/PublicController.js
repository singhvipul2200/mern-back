const WebsiteMetric = require("../Models/WebsiteMetric");
const RegistrationSettings = require("../Models/RegistrationSetting");

class PublicController {
    async getWebsiteMetrics(req, res) {
        try {
            const [metrics, settings] = await Promise.all([
                WebsiteMetric.findOne().sort({createdAt: -1}),
                RegistrationSettings.findOne()
            ]);


            const {_id, __v, ...latest} = metrics?.toObject() ?? {};

            return res.status(200).json({
                ...latest, registrationFee: settings?.feeAmount
            });
        } catch (err) {
            return res.status(500).json({
                success: false,
                error: "An unexpected error occurred.",
            });
        }
    }
}

module.exports = new PublicController();
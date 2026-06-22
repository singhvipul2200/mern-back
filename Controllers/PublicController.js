const WebsiteMetrics = require("../models/WebsiteMetric");
const RegistrationSettings = require("../models/RegistrationSetting");

class PublicController {
    async getWebsiteMetrics(req, res) {
        try {
            const metrics = await WebsiteMetrics.find();
            const settings = await RegistrationSettings.findOne();

            console.log("Settings saved!", settings);

            if (!metrics || metrics.length === 0) return res.status(404).send({
                success: false,
                message: "No website metrics found."
            });

            const {_id, __v, ...response} = metrics.at(-1)?.toObject();

            response.registrationFee = settings?.feeAmount;

            return res.send(response);
        } catch (err) {
            res.status(500).send({
                success: false,
                error: "An unexpected error occurred.",
            })
        }
    }
}

module.exports = new PublicController();
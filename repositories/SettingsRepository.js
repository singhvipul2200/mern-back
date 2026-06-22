const RegistrationSetting = require("../models/RegistrationSetting");
const WebsiteMetric = require("../models/WebsiteMetric");

class SettingsRepository {
    async getRegistrationSetting() {
        let setting = await RegistrationSetting.findOne();
        if (!setting) {
            setting = await RegistrationSetting.create({
                feeAmount: 999,
                membershipDurationMonths: 12,
                isEnabled: true,
            });
        }
        return setting;
    }

    async updateRegistrationSetting(updateData) {
        const setting = await this.getRegistrationSetting();
        return await RegistrationSetting.findByIdAndUpdate(setting._id, updateData, {new: true});
    }

    async getWebsiteMetrics() {
        let metric = await WebsiteMetric.findOne().sort({recordedAt: -1});
        if (!metric) {
            metric = await WebsiteMetric.create({
                candidateCount: 0,
                recruiterCount: 0,
                jobCount: 0,
                placementCount: 0,
            });
        }

        return metric;
    }

    async updateWebsiteMetrics(updateData) {
        let metric = await WebsiteMetric.findOne().sort({recordedAt: -1});
        if (!metric) {
            return await WebsiteMetric.create(updateData);
        }
        return await WebsiteMetric.findByIdAndUpdate(metric._id, updateData, {new: true});
    }
}

module.exports = new SettingsRepository();

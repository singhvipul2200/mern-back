const OTP = require('../Models/OTP');

class OtpRepository {
    async create(data) {
        return await OTP.create(data);
    }

    async findByEmail(email) {
        return await OTP.findOne({email: email.toLowerCase().trim()});
    }

    async deleteByEmail(email) {
        return await OTP.deleteOne({email: email.toLowerCase().trim()});
    }
}

module.exports = new OtpRepository();
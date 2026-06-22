const RecruiterRegistration = require("../Models/RecruiterRegestration.HR");

class RecruiterRegistrationRepository {
    async create(data) {
        return await RecruiterRegistration.create(data);
    }

    async findByEmail(email) {
        return await RecruiterRegistration.findOne({ BusinessEmailID: email });
    }
}

module.exports = new RecruiterRegistrationRepository();

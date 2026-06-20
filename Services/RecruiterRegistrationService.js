const RecruiterRegistrationRepository = require("../Repositories/RecruiterRegistrationRepository");

class RecruiterRegistrationService {
    async submitRegistration(data) {
        const existing = await RecruiterRegistrationRepository.findByEmail(data.BusinessEmailID);
        if (existing) {
            throw new Error("This business email is already registered");
        }

        return await RecruiterRegistrationRepository.create(data);
    }
}

module.exports = new RecruiterRegistrationService();

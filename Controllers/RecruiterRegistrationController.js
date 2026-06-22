const RecruiterRegistrationService = require("../Services/RecruiterRegistrationService");

class RecruiterRegistrationController {
    async submitRegistration(req, res) {
        try {
            //added
            console.log("REQ BODY =", req.body);
            const registration = await RecruiterRegistrationService.submitRegistration(req.body);
            return res.status(201).json({
                success: true,
                message: "Registration submitted successfully. Our team will contact you shortly.",
                data: { registration },
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to submit registration",
            });
        }
    }
}

module.exports = new RecruiterRegistrationController();

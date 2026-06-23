const RecruiterRegistrationRepository = require("../Repositories/RecruiterRegistrationRepository");
const dns = require("dns").promises;
const validateWebsiteDomain = async (website) => {
  try {
    const url = new URL(website);
    const domain = url.hostname;

    await dns.lookup(domain);

    return true;
  } catch (error) {
    return false;
  }
};


class RecruiterRegistrationService {
  async submitRegistration(data) {
    console.log("Received Data:", data);
    console.log("privacyPolicyAccepted:", data.privacyPolicyAccepted);

    if (!data.privacyPolicyAccepted) {
      throw new Error(
        "You must accept Privacy Policy and Terms & Conditions"
      );
    }
    const existing = await RecruiterRegistrationRepository.findByEmail(data.BusinessEmailID);

    if (existing) {
      throw new Error("This business email is already registered");
    }

    //website validate
    const websiteExists = await validateWebsiteDomain(
      data.CompanyWebsite
    );

    console.log("CompanyWebsite:", data.CompanyWebsite);
    console.log("websiteExists:", websiteExists);

    if (!websiteExists) {
      throw new Error("Website domain does not exist");
    }

    return await RecruiterRegistrationRepository.create(data);
  }
}

module.exports = new RecruiterRegistrationService();

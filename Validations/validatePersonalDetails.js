function validatePersonalDetails(details) {
    if (!details) {
        return {
            isValid: false,
            errors: {
                body: "Request body is missing"
            }
        };
    }

    const errors = {};

    // Required Fields
    const requiredFields = {
        dateOfBirth: details.dateOfBirth,
        gender: details.gender,
        whatsappNumber: details.whatsappNumber,
        mobileNumber: details.mobileNumber,
        nationality: details.nationality,
        maritalStatus: details.maritalStatus,
        preferredCommunicationLanguage:
        details.preferredCommunicationLanguage
    };

    for (const [field, value] of Object.entries(requiredFields)) {
        if (
            value === undefined ||
            value === null ||
            (typeof value === "string" && value.trim() === "")
        ) {
            errors[field] = "is missing";
        }
    }

    // Current Address
    if (!details.currentAddress) {
        errors.currentAddress = {
            message: "currentAddress is missing"
        };
    } else {
        const currentAddressErrors = {};

        for (const field of [
            "state",
            "city",
            "pincode",
            "fullAddress"
        ]) {
            if (
                !details.currentAddress[field] ||
                details.currentAddress[field].trim() === ""
            ) {
                currentAddressErrors[field] = "is missing";
            }
        }

        if (Object.keys(currentAddressErrors).length > 0) {
            errors.currentAddress = currentAddressErrors;
        }
    }

    // Permanent Address
    if (!details.permanentAddress) {
        errors.permanentAddress = {
            message: "permanentAddress is missing"
        };
    } else {
        const permanentAddressErrors = {};

        for (const field of [
            "state",
            "city",
            "pincode",
            "fullAddress"
        ]) {
            if (
                !details.permanentAddress[field] ||
                details.permanentAddress[field].trim() === ""
            ) {
                permanentAddressErrors[field] = "is missing";
            }
        }

        if (Object.keys(permanentAddressErrors).length > 0) {
            errors.permanentAddress = permanentAddressErrors;
        }
    }

    // DOB Validation (DD-MM-YYYY)
    if (details.dateOfBirth) {
        const dobRegex = /^\d{2}-\d{2}-\d{4}$/;

        if (!dobRegex.test(details.dateOfBirth)) {
            errors.dateOfBirth =
                "must be in DD-MM-YYYY format";
        } else {
            const [day, month, year] =
                details.dateOfBirth.split("-").map(Number);

            const date = new Date(year, month - 1, day);

            if (
                date.getFullYear() !== year ||
                date.getMonth() !== month - 1 ||
                date.getDate() !== day
            ) {
                errors.dateOfBirth =
                    "is not a valid date";
            }
        }
    }

    // Gender Validation
    const gender = details.gender?.toUpperCase();

    if (
        details.gender &&
        !["MALE", "FEMALE", "OTHER"].includes(gender)
    ) {
        errors.gender =
            "must be one of [MALE, FEMALE, OTHER]";
    }

    // Marital Status Validation
    const maritalStatus =
        details.maritalStatus?.toUpperCase();

    if (
        details.maritalStatus &&
        !["SINGLE", "MARRIED", "DIVORCED", "WIDOWED"].includes(
            maritalStatus
        )
    ) {
        errors.maritalStatus =
            "must be one of [SINGLE, MARRIED, DIVORCED, WIDOWED]";
    }

    // Language Validation
    const language =
        details.preferredCommunicationLanguage?.toUpperCase();

    if (
        details.preferredCommunicationLanguage &&
        !["ENGLISH", "HINDI", "OTHER"].includes(language)
    ) {
        errors.preferredCommunicationLanguage =
            "must be one of [ENGLISH, HINDI, OTHER]";
    }

    const isValid = Object.keys(errors).length === 0;

    if (isValid) {

    }

    return {
        isValid, errors, data: isValid ? ({
            ...requiredFields,
            currentAddress: details.currentAddress, permanentAddress: details.permanentAddress
        }) : null
    };
}

module.exports = validatePersonalDetails;
const StudentResponse = require("./StudentResponse");

class StudentDetailsResponse extends StudentResponse {
    constructor(student, details) {
        super(student);

        this.details = details
            ? {
                id: details._id,
                student: details.student,

                personalInformation: details.personalDetails
                    ? {
                        dateOfBirth: details.personalDetails.dateOfBirth,
                        gender: details.personalDetails.gender,

                        mobileNumber: details.personalDetails.mobileNumber,
                        whatsappNumber:
                        details.personalDetails.whatsappNumber,

                        nationality: details.personalDetails.nationality,

                        maritalStatus:
                        details.personalDetails.maritalStatus,

                        languagesKnown:
                        details.personalDetails.languagesKnown,

                        preferredCommunicationLanguage:
                        details.personalDetails
                            .preferredCommunicationLanguage,

                        currentAddress:
                        details.personalDetails.currentAddress,

                        permanentAddress:
                        details.personalDetails.permanentAddress,
                    }
                    : null,

                education: details.educationDetails
                    ? {
                        highestQualification:
                        details.educationDetails
                            .highestQualification,

                        collegeName:
                        details.educationDetails.collegeName,

                        collegeState:
                        details.educationDetails.collegeState,

                        branch:
                        details.educationDetails.branch,

                        yearOfPassing:
                        details.educationDetails.yearOfPassing,
                    }
                    : null,

                professionalExperience: details.experienceDetails
                    ? {
                        currentEmploymentStatus:
                        details.experienceDetails
                            .currentEmploymentStatus,

                        hasProfessionalExperience:
                        details.experienceDetails
                            .hasProfessionalExperience,

                        totalWorkExperience:
                        details.experienceDetails
                            .totalWorkExperience,
                    }
                    : null,

                careerPreferences: details.careerDetails
                    ? {
                        preferredJobRoles:
                        details.careerDetails.preferredJobRoles,

                        candidateType:
                        details.careerDetails.candidateType,

                        workMode:
                        details.careerDetails.workMode,

                        preferredLocations:
                        details.careerDetails.preferredLocations,

                        willingToRelocate:
                        details.careerDetails.willingToRelocate,

                        preferredShift:
                        details.careerDetails.preferredShift,

                        expectedSalaryCTC:
                        details.careerDetails.expectedSalaryCTC,

                        salaryCurrency:
                        details.careerDetails.salaryCurrency,

                        availabilityToJoin:
                        details.careerDetails.availabilityToJoin,

                        comfortableWithInternationalClients:
                        details.careerDetails
                            .comfortableWithInternationalClients,

                        comfortableWithInternationalTimezone:
                        details.careerDetails
                            .comfortableWithInternationalTimezone,

                        keySkills:
                        details.careerDetails.keySkills,
                    }
                    : null,

                profiles: details.careerDetails
                    ? {
                        resumeLink:
                        details.careerDetails.resumeLink,

                        githubProfile:
                        details.careerDetails.githubProfile,

                        linkedinProfile:
                        details.careerDetails.linkedinProfile,

                        portfolioWebsite:
                        details.careerDetails.portfolioWebsite,
                    }
                    : null,

                createdAt: details.createdAt,
                updatedAt: details.updatedAt,
            }
            : null;
    }
}

module.exports = StudentDetailsResponse;
const StudentResponse = require("./StudentResponse");

class StudentDetailsResponse extends StudentResponse {
    constructor(student, details) {
        super(student);

        this.details = details
            ? {
                id: details._id,
                appliedJobs: details.appliedJobs,

                personalInformation: details.personal
                    ? {
                        currentAddress: details.personal.currentAddress,
                        permanentAddress: details.personal.permanentAddress,

                        country: details.personal.country,
                        dateOfBirth: details.personal.dateOfBirth,
                        gender: details.personal.gender,

                        mobileNumber: details.personal.mobileNumber,
                        whatsappNumber: details.personal.whatsappNumber,

                        maritalStatus: details.personal.maritalStatus,

                        languagesKnown: details.personal.languagesKnown,
                        preferredLanguage:
                        details.personal.preferredCommunicationLanguage,
                    }
                    : null,

                education: details.education
                    ? {
                        highestQualification:
                        details.education.highestQualification,

                        collegeName: details.education.college,

                        collegeState: details.education.collegeState,

                        specialization:
                        details.education.branch,

                        graduationYear:
                        details.education.yearOfPassing,
                    }
                    : null,

                workExperience: details.experience
                    ? {
                        employmentStatus:
                        details.experience.employmentStatus,

                        hasFullTimeExperience:
                        details.experience.hasFullTimeExperience,

                        totalExperienceYears:
                        details.experience.workExperience,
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

                        expectedSalary:
                        details.careerDetails.expectedSalary,

                        salaryCurrency:
                        details.careerDetails.salaryCurrency,

                        availabilityToJoin:
                        details.careerDetails.availabilityToJoin,

                        comfortableWithInternationalClients:
                        details.careerDetails.comfortableWithInternationalClients,

                        comfortableWithInternationalTimezone:
                        details.careerDetails.comfortableWithInternationalTimezone,

                        keySkills:
                        details.careerDetails.keySkills,
                    }
                    : null,

                profiles: details.careerDetails
                    ? {
                        resume:
                        details.careerDetails.resumeLink,

                        github:
                        details.careerDetails.githubProfile,

                        linkedin:
                        details.careerDetails.linkedinProfile,

                        portfolio:
                        details.careerDetails.portfolioWebsite,
                    }
                    : null,

                createdAt: details.createdAt,
                updatedAt: details.updatedAt,
            } : null;
    }
}

module.exports = StudentDetailsResponse;
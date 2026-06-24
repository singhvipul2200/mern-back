const mongoose = require("mongoose");

const studentDetailsSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "StudentSignup",
            required: true,
            unique: true,
        },

        personalDetails: {
            dateOfBirth: {
                type: String,
                required: true,
            },

            gender: {
                type: String,
                enum: ["MALE", "FEMALE", "OTHER"],
                required: true,
            },

            whatsappNumber: {
                type: String,
                required: true,
            },

            mobileNumber: {
                type: String,
                required: true,
            },

            currentAddress: {
                state: {type: String, required: true},
                city: {type: String, required: true},
                pincode: {type: String, required: true},
                fullAddress: {type: String, required: true},
            },

            permanentAddress: {
                state: {type: String, required: true},
                city: {type: String, required: true},
                pincode: {type: String, required: true},
                fullAddress: {type: String, required: true},
            },

            nationality: {type: String, required: true},

            maritalStatus: {
                type: String,
                enum: ["SINGLE", "MARRIED", "DIVORCED", "WIDOWED"],
                required: true,
            },

            languagesKnown: [String],

            preferredCommunicationLanguage: {
                type: String,
                enum: ["ENGLISH", "HINDI", "OTHER"],
                required: true,
            }
        },

        educationDetails: {
            highestQualification: {
                type: String,
                required: true,
            },

            collegeName: {type: String, required: true},

            collegeState: {type: String, required: true},

            branch: {type: String, required: true},

            yearOfPassing: {type: Number, required: true},
        },

        experienceDetails: {
            currentEmploymentStatus: {
                type: String,
                enum: ["EMPLOYED", "UNEMPLOYED", "STUDENT"],
                required: true,
            },

            hasProfessionalExperience: {
                type: Boolean,
                default: false,
            },

            totalWorkExperience: {
                type: String,
                enum: ["Internship", "Fresher", "1 Years", "2 Years", "3 Years", "4+ Years"],
            }
        },

        careerDetails: {
            preferredJobRoles: [{type: String, required: true}],

            candidateType: {type: String, required: true},

            workMode: {
                type: [String],
                required: true
            },

            preferredLocations: [{type: String, required: true}],

            willingToRelocate: {
                type: String,
                enum: ["Yes", "No", "Maybe"],
                required: true,
            },

            preferredShift: {
                type: [String],
                required: true,
            },

            expectedSalaryCTC: {type: Number, required: true},

            salaryCurrency: {
                type: String,
                default: "INR",
            },

            availabilityToJoin: {type: String, required: true},

            comfortableWithInternationalClients: {type: Boolean, required: true},

            comfortableWithInternationalTimezone: {type: Boolean, required: true},

            keySkills: [{type: String, required: true}],

            resumeLink: {type: String, required: true},

            githubProfile: String,

            linkedinProfile: String,

            portfolioWebsite: String,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "StudentDetails",
    studentDetailsSchema
);
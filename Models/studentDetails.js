const mongoose = require("mongoose");

const studentDetailsSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "StudentSignup",
            required: true,
            unique: true,
        },

        personal: {
            type: {
                country: {
                    type: String,
                    required: true,
                },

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
                    postalCode: {type: String, required: true},
                    fullAddress: {type: String, required: true},
                },

                permanentAddress: {
                    state: {type: String, required: true},
                    city: {type: String, required: true},
                    postalCode: {type: String, required: true},
                    fullAddress: {type: String, required: true},
                },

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
                },
            }
        },

        education: {
            type: {
                highestQualification: {
                    type: String,
                    required: true,
                },

                college: {type: String, required: true},

                collegeState: {type: String, required: true},

                branch: {type: String, required: true},

                yearOfPassing: {type: Number, required: true},
            },
        },

        experience: {
            type: {
                employmentStatus: {
                    type: String,
                    enum: ["EMPLOYED", "UNEMPLOYED", "INTERN"]
                },
                hasFullTimeExperience: {
                    type: Boolean,
                    required: true,
                },
                workExperience: {
                    type: String,
                    required: true,
                }
            },
        },

        careerDetails: {
            type: {
                preferredJobRoles: [{type: String, required: true}],

                candidateType: {type: String, required: true},

                workMode: {
                    type: String,
                    enum: ["REMOTE", "ONSITE", "HYBRID"],
                },

                preferredLocations: [{type: String, required: true}],

                willingToRelocate: {
                    type: String,
                    enum: ["YES", "NO", "MAYBE"],
                    required: true,
                },

                preferredShift: {
                    type: String,
                    enum: ["DAY", "NIGHT", "ROTATIONAL"],
                    required: true,
                },

                expectedSalary: {type: Number, required: true},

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
            }
        },

        applicationStatus: {
            type: String,
            enum: ["PENDING", "UNDER_REVIEW", "APPROVED", "REJECTED"],
            default: "PENDING",
        },

        recruiterComment: String,

        accountStatus: {
            type: String,
            enum: ["ACTIVE", "EXPIRED", "DISABLED"],
            default: "ACTIVE",
        },

        appliedJobs: [
            {
                jobId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Job",
                },

                jobTitle: String,

                appliedOn: {
                    type: Date,
                    default: Date.now,
                },

                status: {
                    type: String,
                    enum: [
                        "Applied",
                        "Under Review",
                        "Shortlisted",
                        "Interview Scheduled",
                        "Rejected",
                    ],
                    default: "Applied",
                },

                feedbackFromRecruiter: String,
            },
        ],

        // =====================================
        // PROFILE STATUS
        // =====================================

        profileCompleted: {
            type: Boolean,
            default: false,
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
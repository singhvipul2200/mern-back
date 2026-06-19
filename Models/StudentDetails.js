const mongoose = require("mongoose");

const studentDetailsSchema = new mongoose.Schema(
    {
        // Reference to StudentSignup
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "StudentSignup",
            required: true,
            unique: true,
        },

        // =====================================
        // PERSONAL DETAILS
        // =====================================
        personalDetails: {
            type: {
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
                },
            }
        },

        // =====================================
        // EDUCATION
        // =====================================
        educationDetails: {
            type: {
                highestQualification: {
                    type: String,
                    enum: [
                        "10th",
                        "12th",
                        "Diploma",
                        "Undergraduate",
                        "Postgraduate",
                        "Doctorate",
                    ],
                    required: true,
                },

                collegeName: {type: String, required: true},

                collegeState: {type: String, required: true},

                branch: {type: String, required: true},

                yearOfPassing: {type: Number, required: true},
            },

            // =====================================
            // EXPERIENCE
            // =====================================

            currentEmploymentStatus: {
                type: String,
                enum: ["Employed", "Unemployed", "Student"],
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

        // =====================================
        // CAREER PREFERENCES
        // =====================================
        careerDetails: {
            type: {
                preferredJobRoles: [{type: String, required: true}],

                candidateType: {type: String, required: true},

                workMode: {
                    type: String,
                    enum: ["Remote", "On-site", "Hybrid"],
                },

                preferredLocations: [{type: String, required: true}],

                willingToRelocate: {
                    type: String,
                    enum: ["Yes", "No", "Maybe"],
                    required: true,
                },

                preferredShift: {
                    type: String,
                    enum: ["Day", "Night", "Rotational"],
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
            }
        },

        // =====================================
        // APPLICATION STATUS
        // =====================================

        applicationStatus: {
            type: String,
            enum: ["Pending", "Under Review", "Approved", "Rejected"],
            default: "Pending",
        },

        recruiterComment: String,

        // =====================================
        // MEMBERSHIP
        // =====================================

        registrationNumber: {
            type: String,
            unique: true,
            sparse: true,
        },

        registrationDate: Date,

        membershipValidUntil: Date,

        accountStatus: {
            type: String,
            enum: ["Active", "Expired", "Disabled"],
            default: "Active",
        },

        // =====================================
        // JOB APPLICATIONS
        // =====================================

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
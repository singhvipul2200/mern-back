const Joi = require("joi");

const loginSchema = Joi.object({
    email: Joi.string().email().required().messages({
        "string.email": "Please provide a valid email address",
        "any.required": "Email is required",
    }),
    password: Joi.string().required().messages({
        "any.required": "Password is required",
    }),
});

const changePasswordSchema = Joi.object({
    oldPassword: Joi.string().required().messages({
        "any.required": "Current password is required",
    }),
    newPassword: Joi.string().min(6).required().messages({
        "string.min": "New password must be at least 6 characters long",
        "any.required": "New password is required",
    }),
});

// const profileUpdateSchema = Joi.object({
//   fullName: Joi.string().trim().optional(),
//   email: Joi.string().email().optional(),
//   mobileNumber: Joi.string()
//     .pattern(/^[0-9]{10,12}$/)
//     .optional()
//     .messages({
//       "string.pattern.base": "Mobile number must be a valid 10-12 digit number",
//     }),
// }).min(1);

const profileUpdateSchema = Joi.object({
    fullName: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .optional()
        .messages({
            "string.min": "Full name must be at least 2 characters long",
            "string.max": "Full name cannot exceed 100 characters",
        }),

    email: Joi.string()
        .email()
        .optional()
        .messages({
            "string.email": "Please provide a valid email address",
        }),

    mobileNumber: Joi.string()
        .pattern(/^\+?[1-9]\d{9,14}$/)
        .optional()
        .messages({
            "string.pattern.base":
                "Mobile number must be a valid 10-12 digit number",
        }),
})
    .min(1)
    .messages({
        "object.min": "At least one field is required to update profile",
    });

// const accessControlMatrixItem = Joi.object({
//   page: Joi.string()
//     .valid(
//       "dashboard",
//       "accountCreationStatus",
//       "accountReviewStatus",
//       "registrationFeeStatus",
//       "websiteUpdates",
//       "jobManagement",
//       "companyEnquiries",
//       "paymentManagement",
//       "adminSetting"
//     )
//     .required(),
//   access: Joi.boolean().default(false),
//   viewOnly: Joi.boolean().default(false),
//   editAccess: Joi.boolean().default(false),
// });


const accessControlMatrixItem = Joi.object({
    page: Joi.string()
        .valid(
            "dashboard",
            "accountCreationStatus",
            "accountReviewStatus",
            "registrationFeeStatus",
            "websiteUpdates",
            "jobManagement",
            "companyEnquiries",
            "paymentManagement",
            "adminSetting"
        )
        .required()
        .messages({
            "any.only": "Invalid page permission selected",
            "any.required": "Page name is required",
        }),

    access: Joi.boolean().default(false),

    viewOnly: Joi.boolean().default(false),

    editAccess: Joi.boolean().default(false),
});

// const createSubAdminSchema = Joi.object({
//   fullName: Joi.string().required().trim(),
//   email: Joi.string().email().required(),
//   password: Joi.string().min(6).required(),
//   mobileNumber: Joi.string()
//     .pattern(/^[0-9]{10,12}$/)
//     .required()
//     .messages({
//       "string.pattern.base": "Mobile number must be a valid 10-12 digit number",
//     }),
//   expiryDate: Joi.date().greater("now").required(),
//   accessControl: Joi.array().items(accessControlMatrixItem).min(1).required(),
// });

const createSubAdminSchema = Joi.object({
    fullName: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "Full name is required",
            "string.min": "Full name must be at least 2 characters",
            "string.max": "Full name cannot exceed 100 characters",
            "any.required": "Full name is required",
        }),

    email: Joi.string()
        .email()
        .required()
        .messages({
            "string.email": "Please provide a valid email address",
            "any.required": "Email is required",
        }),

    password: Joi.string()
        .min(6)
        .required()
        .messages({
            "string.min": "Password must be at least 6 characters long",
            "any.required": "Password is required",
        }),

    mobileNumber: Joi.string()
        .pattern(/^\+?[1-9]\d{9,14}$/)
        .required()
        .messages({
            "string.pattern.base":
                "Mobile number must be a valid 10-12 digit number",
            "any.required": "Mobile number is required",
        }),

    expiryDate: Joi.date()
        .greater("now")
        .required()
        .messages({
            "date.greater": "Expiry date must be a future date",
            "any.required": "Expiry date is required",
        }),

    accessControl: Joi.array()
        .items(accessControlMatrixItem)
        .min(1)
        .required()
        .messages({
            "array.min":
                "At least one access permission must be assigned",
            "any.required":
                "Access control configuration is required",
        }),
}).options({
    abortEarly: false,
});


// const updateSubAdminSchema = Joi.object({
//   fullName: Joi.string().trim().optional(),
//   mobileNumber: Joi.string()
//     .pattern(/^\+?[1-9]\d{9,14}$/)
//     .optional(),
//   expiryDate: Joi.date().greater("now").optional(),
// });

// const updateAccessControlSchema = Joi.object({
//   accessControl: Joi.array().items(accessControlMatrixItem).min(1).required(),
// });

// const toggleStatusSchema = Joi.object({
//   status: Joi.string().valid("Active", "Inactive").required(),
// });

// const candidateReviewSchema = Joi.object({
//   comments: Joi.string().required().trim().messages({
//     "any.required": "Review comments / rejection reasons are required",
//   }),
// });

// const paymentVerifySchema = Joi.object({
//   status: Joi.string().valid("SUCCESS", "FAILED").required(),
//   comments: Joi.string().optional().trim(),
// });

// const paymentRefundSchema = Joi.object({
//   reason: Joi.string().required().trim(),
// });

const updateSubAdminSchema = Joi.object({
    fullName: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .optional()
        .messages({
            "string.min": "Full name must be at least 2 characters long",
            "string.max": "Full name cannot exceed 100 characters",
        }),

    mobileNumber: Joi.string()
        .pattern(/^\+?[1-9]\d{9,14}$/)
        .optional()
        .messages({
            "string.pattern.base":
                "Please enter a valid phone number",
        }),

    expiryDate: Joi.date()
        .greater("now")
        .optional()
        .messages({
            "date.greater": "Expiry date must be a future date",
        }),
})
    .min(1)
    .messages({
        "object.min": "At least one field is required to update sub admin",
    });

const updateAccessControlSchema = Joi.object({
    accessControl: Joi.array()
        .items(accessControlMatrixItem)
        .min(1)
        .required()
        .messages({
            "array.min":
                "At least one access permission must be assigned",
            "any.required":
                "Access control configuration is required",
        }),
});


const toggleStatusSchema = Joi.object({
    status: Joi.string()
        .valid("Active", "Inactive")
        .required()
        .messages({
            "any.only":
                "Status must be either Active or Inactive",
            "any.required": "Status is required",
        }),
});


const candidateReviewSchema = Joi.object({
    comments: Joi.string()
        .trim()
        .min(5)
        .max(1000)
        .required()
        .messages({
            "string.empty":
                "Review comments cannot be empty",
            "string.min":
                "Review comments must be at least 5 characters long",
            "string.max":
                "Review comments cannot exceed 1000 characters",
            "any.required":
                "Review comments / rejection reasons are required",
        }),
});


const paymentVerifySchema = Joi.object({
    status: Joi.string()
        .valid("SUCCESS", "FAILED")
        .required()
        .messages({
            "any.only":
                "Status must be SUCCESS or FAILED",
            "any.required":
                "Payment status is required",
        }),

    comments: Joi.string()
        .trim()
        .max(1000)
        .optional()
        .messages({
            "string.max":
                "Comments cannot exceed 1000 characters",
        }),
});

const paymentRefundSchema = Joi.object({
    reason: Joi.string()
        .trim()
        .min(10)
        .max(1000)
        .required()
        .messages({
            "string.empty":
                "Refund reason cannot be empty",
            "string.min":
                "Refund reason must be at least 10 characters long",
            "string.max":
                "Refund reason cannot exceed 1000 characters",
            "any.required":
                "Refund reason is required",
        }),
});


// const createJobSchema = Joi.object({
//   jobTitle: Joi.string().required().trim(),
//   department: Joi.string().required().trim(),
//   location: Joi.string().required().trim(),
//   employmentType: Joi.string().valid("fulltime", "parttime", "internship").required(),
//   experienceRequired: Joi.string().required().trim(),
//   totalVacancies: Joi.number().integer().min(1).required(),
//   totalClientCompanies: Joi.number().integer().min(1).default(1),
//   jobDescription: Joi.string().required(),
//   skillsRequired: Joi.array().items(Joi.string()).default([]),
//   eligibilityCriteria: Joi.string().required(),
//   status: Joi.string().valid("DRAFT", "PUBLISHED", "CLOSED", "ARCHIVED").default("DRAFT"),
// });


const createJobSchema = Joi.object({
    jobTitle: Joi.string().trim().min(3).max(100).required().messages({
        "string.empty": "Job title is required",
        "string.min": "Job title must be at least 3 characters",
        "string.max": "Job title cannot exceed 100 characters",
    }),

    department: Joi.string().trim().required().messages({
        "string.empty": "Department is required",
    }),

    location: Joi.string().trim().required().messages({
        "string.empty": "Location is required",
    }),

    employmentType: Joi.string()
        .valid("fulltime", "parttime", "internship")
        .required()
        .messages({
            "any.only": "Employment type must be fulltime, parttime or internship",
        }),

    experienceRequired: Joi.string().trim().required(),

    totalVacancies: Joi.number()
        .integer()
        .min(1)
        .required()
        .messages({
            "number.min": "At least 1 vacancy is required",
        }),

    totalClientCompanies: Joi.number()
        .integer()
        .min(1)
        .default(1),

    jobDescription: Joi.string()
        .min(20)
        .required()
        .messages({
            "string.min":
                "Job description must contain at least 20 characters",
        }),

    skillsRequired: Joi.array()
        .items(Joi.string().trim())
        .default([]),

    eligibilityCriteria: Joi.string()
        .min(10)
        .required(),

    status: Joi.string()
        .valid("DRAFT", "PUBLISHED", "CLOSED", "ARCHIVED")
        .default("DRAFT"),
});


// const updateJobSchema = Joi.object({
//   jobTitle: Joi.string().trim().optional(),
//   department: Joi.string().trim().optional(),
//   location: Joi.string().trim().optional(),
//   employmentType: Joi.string().valid("fulltime", "parttime", "internship").optional(),
//   experienceRequired: Joi.string().trim().optional(),
//   totalVacancies: Joi.number().integer().min(1).optional(),
//   totalClientCompanies: Joi.number().integer().min(1).optional(),
//   jobDescription: Joi.string().optional(),
//   skillsRequired: Joi.array().items(Joi.string()).optional(),
//   eligibilityCriteria: Joi.string().optional(),
//   status: Joi.string().valid("DRAFT", "PUBLISHED", "CLOSED", "ARCHIVED").optional(),
// });

const updateJobSchema = Joi.object({
    jobTitle: Joi.string().trim().min(3).max(100).optional(),
    department: Joi.string().trim().optional(),
    location: Joi.string().trim().optional(),
    employmentType: Joi.string()
        .valid("fulltime", "parttime", "internship")
        .optional(),
    experienceRequired: Joi.string().trim().optional(),
    totalVacancies: Joi.number().integer().min(1).optional(),
    totalClientCompanies: Joi.number().integer().min(1).optional(),
    jobDescription: Joi.string().min(20).optional(),
    skillsRequired: Joi.array().items(Joi.string()).optional(),
    eligibilityCriteria: Joi.string().min(10).optional(),
    status: Joi.string()
        .valid("DRAFT", "PUBLISHED", "CLOSED", "ARCHIVED")
        .optional(),
})
    .min(1)
    .messages({
        "object.min": "At least one field is required for update",
    });

// Company Enquiry Validation Schemas
const enquiryCreateSchema = Joi.object({
    companyName: Joi.string()
        .trim()
        .min(2)
        .max(200)
        .required()
        .messages({
            "string.empty": "Company name is required",
            "string.min": "Company name must be at least 2 characters",
            "string.max": "Company name cannot exceed 200 characters",
        }),

    companyWebsite: Joi.string()
        .trim()
        .uri()
        .allow(null, "")
        .optional()
        .messages({
            "string.uri": "Please provide a valid website URL",
        }),

    companySize: Joi.string()
        .trim()
        .required()
        .messages({
            "string.empty": "Company size is required",
        }),

    industry: Joi.string()
        .valid(
            "IT",
            "Finance",
            "Healthcare",
            "Education",
            "Manufacturing",
            "Retail",
            "Consulting",
            "E-commerce",
            "Telecommunications",
            "Media & Entertainment",
            "Real Estate",
            "Hospitality",
            "Logistics",
            "Automotive",
            "Pharmaceutical",
            "Other"
        )
        .required()
        .messages({
            "any.only": "Invalid industry selected",
            "any.required": "Industry is required",
        }),

    contactPerson: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "Contact person name is required",
            "string.min": "Contact person name must be at least 2 characters",
            "string.max": "Contact person name cannot exceed 100 characters",
        }),

    email: Joi.string()
        .email()
        .required()
        .messages({
            "string.email": "Please provide a valid business email address",
            "any.required": "Business email is required",
        }),

    phoneNumber: Joi.string()
        .pattern(/^\+?[1-9]\d{9,14}$/)
        .required()
        .messages({
            "string.pattern.base": "Please provide a valid phone number (10-15 digits)",
            "any.required": "Phone number is required",
        }),

    numberOfPositions: Joi.number()
        .integer()
        .min(1)
        .max(10000)
        .required()
        .messages({
            "number.base": "Number of positions must be a number",
            "number.min": "At least 1 position is required",
            "number.max": "Number of positions cannot exceed 10000",
            "any.required": "Number of positions to hire is required",
        }),

    jobDesignation: Joi.string()
        .trim()
        .min(2)
        .max(200)
        .required()
        .messages({
            "string.empty": "Job designation/role is required",
            "string.min": "Job designation must be at least 2 characters",
            "string.max": "Job designation cannot exceed 200 characters",
        }),

    experienceRequired: Joi.string()
        .trim()
        .required()
        .messages({
            "string.empty": "Experience requirement is required",
        }),

    servicesRequired: Joi.array()
        .items(
            Joi.string().valid(
                "Permanent Staffing",
                "Contract Staffing",
                "Executive Search",
                "Campus Hiring",
                "Employer Branding",
                "Resume Database Access",
                "Other HR Solutions"
            )
        )
        .min(1)
        .required()
        .messages({
            "array.min": "At least one service must be selected",
            "any.required": "Services required field is mandatory",
            "any.only": "Invalid service selected",
        }),

    discussionPoints: Joi.string()
        .trim()
        .max(1000)
        .allow(null, "")
        .optional()
        .messages({
            "string.max": "Discussion points cannot exceed 1000 characters",
        }),

    privacyPolicyAccepted: Joi.boolean()
        .valid(true)
        .required()
        .messages({
            "any.only": "Privacy policy must be accepted",
            "any.required": "Privacy policy acceptance is required",
        }),
});

const enquiryUpdateSchema = Joi.object({
    status: Joi.string()
        .valid("New", "Contacted", "In Progress")
        .optional()
        .messages({
            "any.only": "Invalid status. Must be New, Contacted, or In Progress",
        }),

    assignedExecutiveId: Joi.string()
        .hex()
        .length(24)
        .allow(null, "")
        .optional()
        .messages({
            "string.length": "Invalid executive ID",
            "string.hex": "Invalid executive ID format",
        }),
})
    .min(1)
    .messages({
        "object.min": "At least one field is required for update",
    });

const enquiryNoteSchema = Joi.object({
    text: Joi.string()
        .trim()
        .min(5)
        .max(1000)
        .required()
        .messages({
            "string.empty": "Note cannot be empty",
            "string.min": "Note must be at least 5 characters",
            "string.max": "Note cannot exceed 1000 characters",
            "any.required": "Note text is required",
        }),
});

// const registrationFeeSchema = Joi.object({
//   feeAmount: Joi.number().min(0).required(),
//   membershipDurationMonths: Joi.number().integer().min(1).required(),
//   isEnabled: Joi.boolean().required(),
// });

const registrationFeeSchema = Joi.object({
    feeAmount: Joi.number()
        .min(0)
        .required()
        .messages({
            "number.base": "Fee amount must be a number",
        }),

    membershipDurationDays: Joi.number()
        .integer()
        .min(1)
        .required(),

    isEnabled: Joi.boolean()
        .required()
        .messages({
            "any.required": "Fee status is required",
        }),
});

// const websiteMetricsSchema = Joi.object({
//   candidateCount: Joi.number().integer().min(0).required(),
//   recruiterCount: Joi.number().integer().min(0).required(),
//   jobCount: Joi.number().integer().min(0).required(),
//   placementCount: Joi.number().integer().min(0).required(),
// });

const websiteMetricsSchema = Joi.object({
    candidateCount: Joi.number().integer().min(0).required(),
    recruiterCount: Joi.number().integer().min(0).required(),
    jobCount: Joi.number().integer().min(0).required(),
    placementCount: Joi.number().integer().min(0).required(),
}).messages({
    "number.min": "Count cannot be negative",
});


// const createRecruiterSchema = Joi.object({
//   fullName: Joi.string().required().trim(),
//   email: Joi.string().email().required(),
//   password: Joi.string().min(6).required(),
//   mobileNumber: Joi.string().pattern(/^[0-9]{10,12}$/).optional(),
//   expiryDate: Joi.date().greater("now").required(),
// });

const createRecruiterSchema = Joi.object({
    fullName: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "Full name is required",
            "string.min": "Full name must be at least 2 characters",
            "string.max": "Full name cannot exceed 100 characters",
            "any.required": "Full name is required",
        }),

    email: Joi.string()
        .email()
        .lowercase()
        .required()
        .messages({
            "string.email": "Please provide a valid email address",
            "any.required": "Email is required",
        }),

    password: Joi.string()
        .min(8)
        .max(50)
        .required()
        .messages({
            "string.min": "Password must be at least 8 characters long",
            "string.max": "Password cannot exceed 50 characters",
            "any.required": "Password is required",
        }),

    mobileNumber: Joi.string()
        .pattern(/^\+?[1-9]\d{9,14}$/)
        .required()
        .messages({
            "string.pattern.base":
                "Please enter a valid international phone number",
            "any.required": "Mobile number is required",
        }),

    expiryDate: Joi.date()
        .greater("now")
        .required()
        .messages({
            "date.greater": "Expiry date must be a future date",
            "any.required": "Expiry date is required",
        }),
});

// const updateRecruiterSchema = Joi.object({
//   fullName: Joi.string().trim().optional(),
//   mobileNumber: Joi.string().pattern(/^[0-9]{10,12}$/).optional(),
//   expiryDate: Joi.date().greater("now").optional(),
// });

const updateRecruiterSchema = Joi.object({
    fullName: Joi.string().trim().min(2).max(100).optional(),

    mobileNumber: Joi.string()
        .pattern(/^\+?[1-9]\d{9,14}$/)
        .optional()
        .messages({
            "string.pattern.base":
                "Please enter a valid phone number",
        }),

    expiryDate: Joi.date()
        .greater("now")
        .optional(),
})
    .min(1)
    .messages({
        "object.min":
            "At least one field is required to update recruiter",
    });


const createSupportSchema = Joi.object({
    fullName: Joi.string().required().trim(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    mobileNumber: Joi.string().pattern(/^\+?[1-9]\d{9,14}$/).optional(),
    expiryDate: Joi.date().greater("now").required(),
    passingYearAccess: Joi.object({
        fromYear: Joi.number().integer().min(2000).max(2100).required(),
        toYear: Joi.number().integer().min(2000).max(2100).required(),
    }).optional(),
    experienceAccess: Joi.array().items(Joi.string()).optional(),
    databaseAccess: Joi.string().valid("all", "custom").optional(),
    serialNumberRange: Joi.object({
        fromSerial: Joi.number().integer().allow(null).optional(),
        toSerial: Joi.number().integer().allow(null).optional(),
    }).optional(),
});

const updateSupportSchema = Joi.object({
    fullName: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .optional()
        .messages({
            "string.min": "Full name must be at least 2 characters long",
            "string.max": "Full name cannot exceed 100 characters",
        }),

    mobileNumber: Joi.string()
        .pattern(/^\+?[1-9]\d{9,14}$/)
        .optional()
        .messages({
            "string.pattern.base":
                "Please enter a valid phone number",
        }),

    expiryDate: Joi.date()
        .greater("now")
        .optional()
        .messages({
            "date.greater": "Expiry date must be a future date",
        }),

    passingYearAccess: Joi.object({
        fromYear: Joi.number()
            .integer()
            .min(2000)
            .max(2100)
            .required(),

        toYear: Joi.number()
            .integer()
            .min(2000)
            .max(2100)
            .required(),
    }).optional(),

    experienceAccess: Joi.array()
        .items(Joi.string())
        .optional(),

    databaseAccess: Joi.string()
        .valid("all", "custom")
        .optional(),

    serialNumberRange: Joi.object({
        fromSerial: Joi.number()
            .integer()
            .min(1)
            .allow(null)
            .optional(),

        toSerial: Joi.number()
            .integer()
            .min(1)
            .allow(null)
            .optional(),
    }).optional(),
})
    .min(1)
    .messages({
        "object.min":
            "At least one field is required to update support user",
    });
//end

// const recruiterRegistrationSchema = Joi.object({
//   CompanyName: Joi.string().trim().required(),
//   //website validator
//   CompanyWebsite: Joi.string()
//     .uri({
//       scheme: ["http", "https"]
//     })
//     .required()
//     .messages({
//       "string.uri": "Please enter a valid website URL",
//       "any.required": "Company website is required"
//     }),
//   CompanySize: Joi.string().trim().required(),
//   ContactPersonName: Joi.string().trim().required(),
//   BusinessEmailID: Joi.string().email().required(),
//   PhoneNumber: Joi.string().pattern(/^[0-9]{10,15}$/).required().messages({
//     "string.pattern.base": "Phone number must be 10-15 digits",
//   }),
//   Industry: Joi.string().valid("IT", "Finance", "Healthcare", "Education", "Manufacturing", "Retail", "Other").required(),
//   NumberOfPositionToHire: Joi.number().integer().min(1).required(),
//   JobDesignation: Joi.string().trim().required(),
//   ExperienceRequired: Joi.string().trim().required(),
//   NeedYourServiceIn: Joi.string().valid("Campus Hiring", "Lateral Hiring", "Internship Hiring").required(),
//   PointOfDiscuissionForCallBAckRequest: Joi.string().trim().optional(),
//   privacyPolicyAccepted: Joi.boolean()
//     .valid(true)
//     .required()
//     .messages({
//       "any.only":
//         "You must accept Privacy Policy and Terms & Conditions"
//     })
// });


const recruiterRegistrationSchema = Joi.object({
    CompanyName: Joi.string()
        .trim()
        .min(2)
        .max(150)
        .required()
        .messages({
            "string.empty": "Company name is required",
            "string.min": "Company name must be at least 2 characters",
            "string.max": "Company name cannot exceed 150 characters",
        }),

    CompanyWebsite: Joi.string()
        .uri({
            scheme: ["http", "https"],
        })
        .required()
        .messages({
            "string.uri": "Please enter a valid website URL",
            "any.required": "Company website is required",
        }),

    CompanySize: Joi.string()
        .trim()
        .required()
        .messages({
            "string.empty": "Company size is required",
        }),

    ContactPersonName: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.empty": "Contact person name is required",
        }),

    BusinessEmailID: Joi.string()
        .email()
        .required()
        .messages({
            "string.email": "Please provide a valid business email",
            "any.required": "Business email is required",
        }),

    PhoneNumber: Joi.string()
        .pattern(/^\+?[1-9]\d{9,14}$/)
        .required()
        .messages({
            "string.pattern.base":
                "Please enter a valid phone number",
            "any.required": "Phone number is required",
        }),

    Industry: Joi.string()
        .valid(
            "IT",
            "Finance",
            "Healthcare",
            "Education",
            "Manufacturing",
            "Retail",
            "Other"
        )
        .required()
        .messages({
            "any.only": "Please select a valid industry",
        }),

    NumberOfPositionToHire: Joi.number()
        .integer()
        .min(1)
        .required()
        .messages({
            "number.min":
                "Number of positions must be at least 1",
        }),

    JobDesignation: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    ExperienceRequired: Joi.string()
        .trim()
        .required(),

    NeedYourServiceIn: Joi.string()
        .valid(
            "Campus Hiring",
            "Lateral Hiring",
            "Internship Hiring"
        )
        .required(),

    PointOfDiscuissionForCallBAckRequest: Joi.string()
        .trim()
        .max(1000)
        .optional(),

    privacyPolicyAccepted: Joi.boolean()
        .valid(true)
        .required()
        .messages({
            "any.only":
                "You must accept Privacy Policy and Terms & Conditions",
        }),
});

// const updateRecruiterPermissionsSchema = Joi.object({
//   permissions: Joi.object({
//     jobManagement: Joi.object({
//       canCreate: Joi.boolean().optional(),
//       canEdit: Joi.boolean().optional(),
//       canDelete: Joi.boolean().optional(),
//       canPublish: Joi.boolean().optional(),
//     }).optional(),
//     candidateManagement: Joi.object({
//       canView: Joi.boolean().optional(),
//       canUpdateStatus: Joi.boolean().optional(),
//       canExport: Joi.boolean().optional(),
//       canScheduleInterview: Joi.boolean().optional(),
//     }).optional(),
//     analytics: Joi.object({
//       canViewStats: Joi.boolean().optional(),
//       canExportReports: Joi.boolean().optional(),
//     }).optional(),
//   }).required(),
// });


const updateRecruiterPermissionsSchema = Joi.object({
    permissions: Joi.object({
        jobManagement: Joi.object({
            canCreate: Joi.boolean(),
            canEdit: Joi.boolean(),
            canDelete: Joi.boolean(),
            canPublish: Joi.boolean(),
        }).optional(),

        candidateManagement: Joi.object({
            canView: Joi.boolean(),
            canUpdateStatus: Joi.boolean(),
            canExport: Joi.boolean(),
            canScheduleInterview: Joi.boolean(),
        }).optional(),

        analytics: Joi.object({
            canViewStats: Joi.boolean(),
            canExportReports: Joi.boolean(),
        }).optional(),
    })
        .min(1)
        .required()
        .messages({
            "object.min":
                "At least one permission group is required",
            "any.required":
                "Permissions object is required",
        }),
});
module.exports = {
    loginSchema,
    changePasswordSchema,
    profileUpdateSchema,
    createSubAdminSchema,
    updateSubAdminSchema,
    updateAccessControlSchema,
    toggleStatusSchema,
    candidateReviewSchema,
    paymentVerifySchema,
    paymentRefundSchema,
    createJobSchema,
    updateJobSchema,
    enquiryCreateSchema,
    enquiryUpdateSchema,
    enquiryNoteSchema,
    registrationFeeSchema,
    websiteMetricsSchema,
    createRecruiterSchema,
    updateRecruiterSchema,
    updateRecruiterPermissionsSchema,
    createSupportSchema,
    updateSupportSchema,
    recruiterRegistrationSchema,
};

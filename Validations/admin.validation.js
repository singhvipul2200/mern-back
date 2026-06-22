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

const profileUpdateSchema = Joi.object({
  fullName: Joi.string().trim().optional(),
  email: Joi.string().email().optional(),
  mobileNumber: Joi.string()
    .pattern(/^[0-9]{10,12}$/)
    .optional()
    .messages({
      "string.pattern.base": "Mobile number must be a valid 10-12 digit number",
    }),
}).min(1);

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
    .required(),
  access: Joi.boolean().default(false),
  viewOnly: Joi.boolean().default(false),
  editAccess: Joi.boolean().default(false),
});

const createSubAdminSchema = Joi.object({
  fullName: Joi.string().required().trim(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  mobileNumber: Joi.string()
    .pattern(/^[0-9]{10,12}$/)
    .required()
    .messages({
      "string.pattern.base": "Mobile number must be a valid 10-12 digit number",
    }),
  expiryDate: Joi.date().greater("now").required(),
  accessControl: Joi.array().items(accessControlMatrixItem).min(1).required(),
});

const updateSubAdminSchema = Joi.object({
  fullName: Joi.string().trim().optional(),
  mobileNumber: Joi.string()
    .pattern(/^[0-9]{10,12}$/)
    .optional(),
  expiryDate: Joi.date().greater("now").optional(),
});

const updateAccessControlSchema = Joi.object({
  accessControl: Joi.array().items(accessControlMatrixItem).min(1).required(),
});

const toggleStatusSchema = Joi.object({
  status: Joi.string().valid("Active", "Inactive").required(),
});

const candidateReviewSchema = Joi.object({
  comments: Joi.string().required().trim().messages({
    "any.required": "Review comments / rejection reasons are required",
  }),
});

const paymentVerifySchema = Joi.object({
  status: Joi.string().valid("SUCCESS", "FAILED").required(),
  comments: Joi.string().optional().trim(),
});

const paymentRefundSchema = Joi.object({
  reason: Joi.string().required().trim(),
});

const createJobSchema = Joi.object({
  jobTitle: Joi.string().required().trim(),
  department: Joi.string().required().trim(),
  location: Joi.string().required().trim(),
  employmentType: Joi.string().valid("fulltime", "parttime", "internship").required(),
  experienceRequired: Joi.string().required().trim(),
  totalVacancies: Joi.number().integer().min(1).required(),
  totalClientCompanies: Joi.number().integer().min(1).default(1),
  jobDescription: Joi.string().required(),
  skillsRequired: Joi.array().items(Joi.string()).default([]),
  eligibilityCriteria: Joi.string().required(),
  status: Joi.string().valid("DRAFT", "PUBLISHED", "CLOSED", "ARCHIVED").default("DRAFT"),
});

const updateJobSchema = Joi.object({
  jobTitle: Joi.string().trim().optional(),
  department: Joi.string().trim().optional(),
  location: Joi.string().trim().optional(),
  employmentType: Joi.string().valid("fulltime", "parttime", "internship").optional(),
  experienceRequired: Joi.string().trim().optional(),
  totalVacancies: Joi.number().integer().min(1).optional(),
  totalClientCompanies: Joi.number().integer().min(1).optional(),
  jobDescription: Joi.string().optional(),
  skillsRequired: Joi.array().items(Joi.string()).optional(),
  eligibilityCriteria: Joi.string().optional(),
  status: Joi.string().valid("DRAFT", "PUBLISHED", "CLOSED", "ARCHIVED").optional(),
});

const enquiryUpdateSchema = Joi.object({
  status: Joi.string().valid("NEW", "IN_PROGRESS", "CONVERTED", "CLOSED").optional(),
  assignedExecutiveId: Joi.string().hex().length(24).optional(),
});

const enquiryNoteSchema = Joi.object({
  text: Joi.string().required().trim(),
});

const registrationFeeSchema = Joi.object({
  feeAmount: Joi.number().min(0).required(),
  membershipDurationMonths: Joi.number().integer().min(1).required(),
  isEnabled: Joi.boolean().required(),
});

const websiteMetricsSchema = Joi.object({
  candidateCount: Joi.number().integer().min(0).required(),
  recruiterCount: Joi.number().integer().min(0).required(),
  jobCount: Joi.number().integer().min(0).required(),
  placementCount: Joi.number().integer().min(0).required(),
});

const createRecruiterSchema = Joi.object({
  fullName: Joi.string().required().trim(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  mobileNumber: Joi.string().pattern(/^[0-9]{10,12}$/).optional(),
  expiryDate: Joi.date().greater("now").required(),
});

const updateRecruiterSchema = Joi.object({
  fullName: Joi.string().trim().optional(),
  mobileNumber: Joi.string().pattern(/^[0-9]{10,12}$/).optional(),
  expiryDate: Joi.date().greater("now").optional(),
});

const createSupportSchema = Joi.object({
  fullName: Joi.string().required().trim(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  mobileNumber: Joi.string().pattern(/^[0-9]{10,12}$/).optional(),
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
  fullName: Joi.string().trim().optional(),
  mobileNumber: Joi.string().pattern(/^[0-9]{10,12}$/).optional(),
  expiryDate: Joi.date().greater("now").optional(),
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

const recruiterRegistrationSchema = Joi.object({
  CompanyName: Joi.string().trim().required(),
  //website validator
  CompanyWebsite: Joi.string()
    .uri({
      scheme: ["http", "https"]
    })
    .required()
    .messages({
      "string.uri": "Please enter a valid website URL",
      "any.required": "Company website is required"
    }),
  CompanySize: Joi.string().trim().required(),
  ContactPersonName: Joi.string().trim().required(),
  BusinessEmailID: Joi.string().email().required(),
  PhoneNumber: Joi.string().pattern(/^[0-9]{10,15}$/).required().messages({
    "string.pattern.base": "Phone number must be 10-15 digits",
  }),
  Industry: Joi.string().valid("IT", "Finance", "Healthcare", "Education", "Manufacturing", "Retail", "Other").required(),
  NumberOfPositionToHire: Joi.number().integer().min(1).required(),
  JobDesignation: Joi.string().trim().required(),
  ExperienceRequired: Joi.string().trim().required(),
  NeedYourServiceIn: Joi.string().valid("Campus Hiring", "Lateral Hiring", "Internship Hiring").required(),
  PointOfDiscuissionForCallBAckRequest: Joi.string().trim().optional(),
  privacyPolicyAccepted: Joi.boolean()
    .valid(true)
    .required()
    .messages({
      "any.only":
        "You must accept Privacy Policy and Terms & Conditions"
    })
});


const updateRecruiterPermissionsSchema = Joi.object({
  permissions: Joi.object({
    jobManagement: Joi.object({
      canCreate: Joi.boolean().optional(),
      canEdit: Joi.boolean().optional(),
      canDelete: Joi.boolean().optional(),
      canPublish: Joi.boolean().optional(),
    }).optional(),
    candidateManagement: Joi.object({
      canView: Joi.boolean().optional(),
      canUpdateStatus: Joi.boolean().optional(),
      canExport: Joi.boolean().optional(),
      canScheduleInterview: Joi.boolean().optional(),
    }).optional(),
    analytics: Joi.object({
      canViewStats: Joi.boolean().optional(),
      canExportReports: Joi.boolean().optional(),
    }).optional(),
  }).required(),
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

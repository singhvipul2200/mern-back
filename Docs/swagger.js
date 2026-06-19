const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "HireEdge Recruitment Portal — Full API",
      version: "1.0.0",
      description:
        "API documentation for HireEdge. Segments: Student Auth, Student Onboarding, Student Dashboard, HR Jobs, Admin Auth, Admin Dashboard, Candidate Review, Payment Management, Job Management, Company Enquiry, Website Settings, Sub-Admin, Support Team, HR Recruiter Management.",
      contact: {
        name: "HireEdge Backend Team",
      },
    },
    servers: [
      {
        url: "http://localhost:5001",
        description: "Development Admin Service Server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Admin JWT access token (adminAccessToken from localStorage)",
        },
        studentBearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Student JWT token (studentToken from localStorage)",
        },
      },
      schemas: {
        // ── Student ──────────────────────────────────────
        StudentSignup: {
          type: "object",
          properties: {
            _id: { type: "string" },
            fullName: { type: "string" },
            email: { type: "string", format: "email" },
            accountType: { type: "string", enum: ["Admin", "Student", "Instructor"], default: "Student" },
            additionalDetails: { type: "string", description: "ObjectId ref → StudentDetails" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        StudentDetails: {
          type: "object",
          properties: {
            _id: { type: "string" },
            student: { type: "string", description: "ObjectId ref → StudentSignup" },
            dateOfBirth: { type: "string", format: "date" },
            gender: { type: "string", enum: ["Male", "Female", "Other"] },
            mobileNumber: { type: "string" },
            whatsappNumber: { type: "string" },
            currentAddress: {
              type: "object",
              properties: {
                state: { type: "string" },
                city: { type: "string" },
                pincode: { type: "string" },
                fullAddress: { type: "string" },
              },
            },
            permanentAddress: {
              type: "object",
              properties: {
                state: { type: "string" },
                city: { type: "string" },
                pincode: { type: "string" },
                fullAddress: { type: "string" },
              },
            },
            nationality: { type: "string" },
            maritalStatus: { type: "string", enum: ["Single", "Married", "Divorced", "Widowed"] },
            languagesKnown: { type: "array", items: { type: "string" } },
            preferredCommunicationLanguage: { type: "string", enum: ["English", "Hindi", "Other"] },
            education: {
              type: "object",
              properties: {
                highestQualification: { type: "string", enum: ["10th", "12th", "Diploma", "Undergraduate", "Postgraduate", "Doctorate"] },
                collegeName: { type: "string" },
                collegeState: { type: "string" },
                branch: { type: "string" },
                yearOfPassing: { type: "integer" },
              },
            },
            currentEmploymentStatus: { type: "string", enum: ["Employed", "Unemployed", "Student"] },
            hasProfessionalExperience: { type: "boolean" },
            totalWorkExperience: { type: "string", enum: ["Internship", "Fresher", "1 Years", "2 Years", "3 Years", "4+ Years"] },
            preferredJobRoles: { type: "array", items: { type: "string" } },
            candidateType: { type: "string" },
            workMode: { type: "string", enum: ["Remote", "On-site", "Hybrid"] },
            preferredLocations: { type: "array", items: { type: "string" } },
            willingToRelocate: { type: "string", enum: ["Yes", "No", "Maybe"] },
            preferredShift: { type: "string", enum: ["Day", "Night", "Rotational"] },
            expectedSalaryCTC: { type: "number" },
            salaryCurrency: { type: "string", default: "INR" },
            availabilityToJoin: { type: "string" },
            comfortableWithInternationalClients: { type: "boolean" },
            comfortableWithInternationalTimezone: { type: "boolean" },
            keySkills: { type: "array", items: { type: "string" } },
            resumeLink: { type: "string" },
            githubProfile: { type: "string" },
            linkedinProfile: { type: "string" },
            portfolioWebsite: { type: "string" },
            applicationStatus: { type: "string", enum: ["Pending", "Under Review", "Approved", "Rejected"], default: "Pending" },
            recruiterComment: { type: "string" },
            registrationNumber: { type: "string" },
            registrationDate: { type: "string", format: "date-time" },
            membershipValidUntil: { type: "string", format: "date-time" },
            accountStatus: { type: "string", enum: ["Active", "Expired", "Disabled"], default: "Active" },
            appliedJobs: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  jobId: { type: "string", description: "ObjectId ref → Job" },
                  jobTitle: { type: "string" },
                  appliedOn: { type: "string", format: "date-time" },
                  status: { type: "string", enum: ["Applied", "Under Review", "Shortlisted", "Interview Scheduled", "Rejected"], default: "Applied" },
                  feedbackFromRecruiter: { type: "string" },
                },
              },
            },
            profileCompleted: { type: "boolean", default: false },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        // ── Admin ────────────────────────────────────────
        AdminUser: {
          type: "object",
          properties: {
            _id: { type: "string" },
            fullName: { type: "string" },
            email: { type: "string", format: "email" },
            mobileNumber: { type: "string" },
            role: { type: "string", enum: ["SUPER_ADMIN", "SUB_ADMIN", "SUPPORT_EXECUTIVE", "HR_RECRUITER"] },
            status: { type: "string", enum: ["Active", "Inactive"], default: "Active" },
            lastLogin: { type: "string", format: "date-time" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        SubAdminDetail: {
          type: "object",
          properties: {
            _id: { type: "string" },
            adminUser: { type: "string", description: "ObjectId ref → AdminUser" },
            accessControl: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  page: { type: "string", enum: ["dashboard", "accountCreationStatus", "accountReviewStatus", "registrationFeeStatus", "websiteUpdates", "jobManagement", "companyEnquiries", "paymentManagement", "adminSetting"] },
                  access: { type: "boolean", default: false },
                  viewOnly: { type: "boolean", default: false },
                  editAccess: { type: "boolean", default: false },
                },
              },
            },
            expiryDate: { type: "string", format: "date" },
            createdBy: { type: "string", description: "ObjectId ref → AdminUser" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        SupportDetail: {
          type: "object",
          properties: {
            _id: { type: "string" },
            adminUser: { type: "string", description: "ObjectId ref → AdminUser" },
            expiryDate: { type: "string", format: "date" },
            passingYearAccess: {
              type: "object",
              properties: {
                fromYear: { type: "integer", default: 2020 },
                toYear: { type: "integer", default: 2028 },
              },
            },
            experienceAccess: { type: "array", items: { type: "string" }, default: ["All"] },
            databaseAccess: { type: "string", enum: ["all", "custom"], default: "all" },
            serialNumberRange: {
              type: "object",
              properties: {
                fromSerial: { type: "integer", nullable: true },
                toSerial: { type: "integer", nullable: true },
              },
            },
            createdBy: { type: "string", description: "ObjectId ref → AdminUser" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        RecruiterDetail: {
          type: "object",
          properties: {
            _id: { type: "string" },
            adminUser: { type: "string", description: "ObjectId ref → AdminUser" },
            expiryDate: { type: "string", format: "date" },
            createdBy: { type: "string", description: "ObjectId ref → AdminUser" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        // ── Admin Job (Job.js) ───────────────────────────
        Job: {
          type: "object",
          properties: {
            _id: { type: "string" },
            jobTitle: { type: "string" },
            department: { type: "string" },
            location: { type: "string" },
            employmentType: { type: "string", enum: ["fulltime", "parttime", "internship"], default: "fulltime" },
            experienceRequired: { type: "string" },
            totalVacancies: { type: "integer", minimum: 1 },
            totalClientCompanies: { type: "integer", minimum: 1, default: 1 },
            jobDescription: { type: "string" },
            skillsRequired: { type: "array", items: { type: "string" } },
            eligibilityCriteria: { type: "string" },
            postedBy: { type: "string", description: "ObjectId ref → AdminUser" },
            postedOn: { type: "string", format: "date-time" },
            status: { type: "string", enum: ["DRAFT", "PUBLISHED", "CLOSED", "ARCHIVED"], default: "DRAFT" },
            applicationCount: { type: "integer", default: 0 },
            isDeleted: { type: "boolean", default: false },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        // ── HR Job Posting (JobPostingmodel.HR.js) ───────
        HRJobPosting: {
          type: "object",
          properties: {
            _id: { type: "string" },
            jobTitle: { type: "string" },
            Department: { type: "string", enum: ["HR", "technical", "nontechnical"] },
            Location: { type: "string" },
            EmploymentType: { type: "string", enum: ["fulltime", "parttime", "internship"], default: "fulltime" },
            ExperienceRequired: { type: "string" },
            TotalVacancies: { type: "integer" },
            TotalClientCompanies: { type: "integer" },
            JobDescription: { type: "string" },
            SkillsRequired: { type: "array", items: { type: "string" } },
            EligibilityCriteria: { type: "string" },
            PostedBy: { type: "string", description: "ObjectId ref → HR" },
            PostedOn: { type: "string", format: "date-time" },
            JobStatus: { type: "string", enum: ["Active", "inactive", "Closed"], default: "Active" },
          },
        },
        // ── Payment ──────────────────────────────────────
        Payment: {
          type: "object",
          properties: {
            _id: { type: "string" },
            candidate: { type: "string", description: "ObjectId ref → StudentSignup" },
            amount: { type: "number", minimum: 0 },
            transactionId: { type: "string" },
            paymentStatus: { type: "string", enum: ["PENDING", "SUCCESS", "FAILED", "REFUNDED"], default: "PENDING" },
            refundReason: { type: "string" },
            verifiedBy: { type: "string", description: "ObjectId ref → AdminUser" },
            verifiedAt: { type: "string", format: "date-time" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        // ── Company Enquiry ──────────────────────────────
        CompanyEnquiry: {
          type: "object",
          properties: {
            _id: { type: "string" },
            companyName: { type: "string" },
            contactPerson: { type: "string" },
            email: { type: "string", format: "email" },
            mobileNumber: { type: "string" },
            status: { type: "string", enum: ["NEW", "IN_PROGRESS", "CONVERTED", "CLOSED"], default: "NEW" },
            assignedExecutive: { type: "string", description: "ObjectId ref → AdminUser" },
            notes: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  author: { type: "string", description: "ObjectId ref → AdminUser" },
                  text: { type: "string" },
                  createdAt: { type: "string", format: "date-time" },
                },
              },
            },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        // ── Standard Responses ───────────────────────────
        StandardSuccessResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "Operation completed successfully" },
            data: { type: "object" },
          },
        },
        StandardErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string", example: "An error occurred" },
          },
        },
      },
    },
  },
  apis: [
    // Include route files containing JSDoc declarations
    "./routes/*.js",
    "./routes/admin/*.js",
    "./server.js",
    "./docs/swagger-docs.js" 
  ],
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = {
  swaggerUi,
  swaggerSpec,
};

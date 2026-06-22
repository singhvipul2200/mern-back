/**
 * @swagger
 * tags:
 *   - name: Student Auth
 *     description: OTP, signup and login for students
 *   - name: Student Onboarding
 *     description: Step-by-step profile completion (personal, education, experience, career, submit)
 *   - name: Student Dashboard
 *     description: Profile, application status, applied jobs, and change password
 *   - name: HR Jobs (Public)
 *     description: Public job listings posted by HR recruiters
 *   - name: Admin Auth
 *     description: Admin login, session refresh, password changes, and logout
 *   - name: Admin Dashboard
 *     description: Aggregated analytics for candidates, registration fees, and general jobs overview
 *   - name: Candidate Review
 *     description: Candidate registration profiles approvals and rejection workflows
 *   - name: Payment Management
 *     description: Membership transaction histories, status checks, verifications, and refunds
 *   - name: Job Management
 *     description: Administrative CRUD operations, applications counters, and status updates for jobs
 *   - name: Company Enquiry
 *     description: B2B corporate contact leads assignment and notes logging
 *   - name: Website Management & Settings
 *     description: Global registration fee and counters adjustments
 *   - name: Sub-Admin Management
 *     description: Super-Admin control panels to create sub-admin access configurations
 *   - name: Support Team Management
 *     description: Super-Admin control to create and manage support executives
 *   - name: HR Recruiter Management
 *     description: Super-Admin control to create and manage HR recruiters
 *   - name: Pre-Application Form
 *     description: Public pre-application candidate registration form
 *   - name: Accounts
 *     description: User registration and account management endpoints
 */

// ─────────────────────────────────────────────
// SEGMENT 1 — STUDENT AUTH
// ─────────────────────────────────────────────

/**
 * @swagger
 * /api/auth/send-otp:
 *   post:
 *     summary: Send OTP to student email before signup
 *     tags: [Student Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email: { type: string, format: email, example: student@example.com }
 *     responses:
 *       200:
 *         description: OTP sent successfully
 *       401:
 *         description: User already exists
 */

/**
 * @swagger
 * /api/auth/signup:
 *   post:
 *     summary: Register a new student account
 *     tags: [Student Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [fullName, email, password, confirmPassword, otp]
 *             properties:
 *               fullName: { type: string, example: Rahul Sharma }
 *               email: { type: string, format: email, example: rahul@example.com }
 *               password: { type: string, example: Pass@1234 }
 *               confirmPassword: { type: string, example: Pass@1234 }
 *               otp: { type: string, example: "482910" }
 *     responses:
 *       201:
 *         description: Student registered successfully
 *       400:
 *         description: Passwords do not match / Invalid OTP / User already exists
 */

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Student login — returns JWT token
 *     tags: [Student Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, format: email, example: rahul@example.com }
 *               password: { type: string, example: Pass@1234 }
 *     responses:
 *       200:
 *         description: Login successful — save token as studentToken in localStorage
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 token: { type: string }
 *                 user:
 *                   type: object
 *                   properties:
 *                     _id: { type: string }
 *                     fullName: { type: string }
 *                     email: { type: string }
 *                     accountType: { type: string, example: Student }
 *                     additionalDetails:
 *                       type: object
 *                       properties:
 *                         _id: { type: string }
 *                         registrationNumber: { type: string }
 *       401:
 *         description: Invalid credentials
 */

// ─────────────────────────────────────────────
// SEGMENT 2 — STUDENT ONBOARDING (Protected)
// ─────────────────────────────────────────────

/**
 * @swagger
 * /api/student/step1/personal:
 *   post:
 *     summary: Save personal details (Step 1)
 *     tags: [Student Onboarding]
 *     security: [{ studentBearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               dateOfBirth: { type: string, format: date, example: "2000-05-15" }
 *               gender: { type: string, enum: [Male, Female, Other] }
 *               mobileNumber: { type: string, example: "9876543210" }
 *               whatsappNumber: { type: string, example: "9876543210" }
 *               nationality: { type: string, example: Indian }
 *               maritalStatus: { type: string, enum: [Single, Married, Divorced, Widowed] }
 *               languagesKnown: { type: array, items: { type: string } }
 *               preferredCommunicationLanguage: { type: string, enum: [English, Hindi, Other] }
 *               currentAddress:
 *                 type: object
 *                 properties:
 *                   state: { type: string }
 *                   city: { type: string }
 *                   pincode: { type: string }
 *                   fullAddress: { type: string }
 *     responses:
 *       200:
 *         description: Personal details saved
 */

/**
 * @swagger
 * /api/student/step2/education:
 *   post:
 *     summary: Save education details (Step 2)
 *     tags: [Student Onboarding]
 *     security: [{ studentBearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               highestQualification: { type: string, enum: [10th, 12th, Diploma, Undergraduate, Postgraduate, Doctorate] }
 *               collegeName: { type: string, example: ABC University }
 *               collegeState: { type: string, example: Maharashtra }
 *               branch: { type: string, example: Computer Science }
 *               yearOfPassing: { type: integer, example: 2024 }
 *     responses:
 *       200:
 *         description: Education details saved
 */

/**
 * @swagger
 * /api/student/step3/experience:
 *   post:
 *     summary: Save professional experience (Step 3)
 *     tags: [Student Onboarding]
 *     security: [{ studentBearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               currentEmploymentStatus: { type: string, enum: [Employed, Unemployed, Student] }
 *               hasProfessionalExperience: { type: boolean, example: false }
 *               totalWorkExperience: { type: string, enum: [Internship, Fresher, "1 Years", "2 Years", "3 Years", "4+ Years"] }
 *     responses:
 *       200:
 *         description: Experience details saved
 */

/**
 * @swagger
 * /api/student/step4/career:
 *   post:
 *     summary: Save career preferences (Step 4)
 *     tags: [Student Onboarding]
 *     security: [{ studentBearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               preferredJobRoles: { type: array, items: { type: string } }
 *               candidateType: { type: string, example: Fresher }
 *               workMode: { type: string, enum: [Remote, On-site, Hybrid] }
 *               preferredLocations: { type: array, items: { type: string } }
 *               willingToRelocate: { type: string, enum: [Yes, No, Maybe] }
 *               preferredShift: { type: string, enum: [Day, Night, Rotational] }
 *               expectedSalaryCTC: { type: number, example: 600000 }
 *               availabilityToJoin: { type: string, example: "30 Days" }
 *               comfortableWithInternationalClients: { type: boolean }
 *               comfortableWithInternationalTimezone: { type: boolean }
 *               keySkills: { type: array, items: { type: string } }
 *               resumeLink: { type: string }
 *               githubProfile: { type: string }
 *               linkedinProfile: { type: string }
 *               portfolioWebsite: { type: string }
 *     responses:
 *       200:
 *         description: Career preferences saved
 */

/**
 * @swagger
 * /api/student/submit:
 *   post:
 *     summary: Submit completed profile for admin review
 *     tags: [Student Onboarding]
 *     security: [{ studentBearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Application submitted — status set to Under Review
 */

// ─────────────────────────────────────────────
// SEGMENT 3 — STUDENT DASHBOARD (Protected)
// ─────────────────────────────────────────────

/**
 * @swagger
 * /api/student/profile:
 *   get:
 *     summary: Get full student profile
 *     tags: [Student Dashboard]
 *     security: [{ studentBearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Full StudentDetails object
 *       404:
 *         description: Profile not found
 */

/**
 * @swagger
 * /api/student/application-status:
 *   get:
 *     summary: Get application status and membership info
 *     tags: [Student Dashboard]
 *     security: [{ studentBearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Application status
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: object
 *                   properties:
 *                     applicationStatus: { type: string, enum: [Pending, Under Review, Approved, Rejected] }
 *                     recruiterComment: { type: string }
 *                     registrationNumber: { type: string }
 *                     membershipValidUntil: { type: string, format: date-time }
 *                     accountStatus: { type: string, enum: [Active, Expired, Disabled] }
 */

/**
 * @swagger
 * /api/student/applied-jobs:
 *   get:
 *     summary: Get list of jobs the student has applied to
 *     tags: [Student Dashboard]
 *     security: [{ studentBearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Applied jobs array
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       jobTitle: { type: string }
 *                       appliedOn: { type: string, format: date-time }
 *                       status: { type: string, enum: [Applied, Under Review, Shortlisted, Interview Scheduled, Rejected] }
 *                       feedbackFromRecruiter: { type: string }
 */

/**
 * @swagger
 * /api/student/change-password:
 *   put:
 *     summary: Change student password
 *     tags: [Student Dashboard]
 *     security: [{ studentBearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [currentPassword, newPassword]
 *             properties:
 *               currentPassword: { type: string, example: OldPass@123 }
 *               newPassword: { type: string, example: NewPass@456 }
 *     responses:
 *       200:
 *         description: Password updated successfully
 *       400:
 *         description: Current password is incorrect
 */

// ─────────────────────────────────────────────
// SEGMENT 4 — HR JOBS
// ─────────────────────────────────────────────

/**
 * @swagger
 * /api/hr/jobs:
 *   get:
 *     summary: Get all job listings with search, filters, sorting & pagination (public)
 *     tags: [HR Jobs (Public)]
 *     parameters:
 *       - name: page
 *         in: query
 *         schema: { type: integer, default: 1 }
 *         description: Page number
 *       - name: limit
 *         in: query
 *         schema: { type: integer, default: 10 }
 *         description: Results per page (max 100)
 *       - name: search
 *         in: query
 *         schema: { type: string }
 *         description: Search across jobTitle, Department, Location, SkillsRequired
 *       - name: status
 *         in: query
 *         schema: { type: string, enum: [Active, inactive, Closed] }
 *         description: Filter by job status
 *       - name: employmentType
 *         in: query
 *         schema: { type: string, enum: [fulltime, parttime, internship] }
 *         description: Filter by employment type
 *       - name: location
 *         in: query
 *         schema: { type: string }
 *         description: Filter by location (partial match)
 *       - name: sortBy
 *         in: query
 *         schema: { type: string, enum: [jobTitle, PostedOn, TotalVacancies, Location], default: PostedOn }
 *         description: Field to sort by
 *       - name: sortOrder
 *         in: query
 *         schema: { type: string, enum: [asc, desc], default: desc }
 *         description: Sort direction
 *     responses:
 *       200:
 *         description: Paginated job listings
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 data:
 *                   type: object
 *                   properties:
 *                     jobs: { type: array, items: { $ref: '#/components/schemas/HRJobPosting' } }
 *                     total: { type: integer, example: 56 }
 *                     page: { type: integer, example: 1 }
 *                     limit: { type: integer, example: 10 }
 *                     totalPages: { type: integer, example: 6 }
 */

/**
 * @swagger
 * /api/hr/jobs/{id}:
 *   get:
 *     summary: Get a single job by ID (public)
 *     tags: [HR Jobs (Public)]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Job details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data: { $ref: '#/components/schemas/HRJobPosting' }
 *       404:
 *         description: Job not found
 */

/**
 * @swagger
 * /api/hr/api/jobs:
 *   post:
 *     summary: Create a new job posting (HR protected)
 *     tags: [HR Jobs (Public)]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [jobTitle, Department, Location, EmploymentType, ExperienceRequired, TotalVacancies, TotalClientCompanies, JobDescription, EligibilityCriteria]
 *             properties:
 *               jobTitle: { type: string, example: Frontend Developer }
 *               Department: { type: string, enum: [HR, technical, nontechnical] }
 *               Location: { type: string, example: Bangalore }
 *               EmploymentType: { type: string, enum: [fulltime, parttime, internship] }
 *               ExperienceRequired: { type: string, example: "2-4 years" }
 *               TotalVacancies: { type: integer, example: 5 }
 *               TotalClientCompanies: { type: integer, example: 3 }
 *               JobDescription: { type: string }
 *               SkillsRequired: { type: array, items: { type: string } }
 *               EligibilityCriteria: { type: string }
 *     responses:
 *       201:
 *         description: Job posted successfully
 *       400:
 *         description: Validation error — missing required field
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/hr/api/jobs/{id}:
 *   put:
 *     summary: Update a job posting (HR protected — owner only, with status workflow validation)
 *     tags: [HR Jobs (Public)]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               jobTitle: { type: string }
 *               Department: { type: string, enum: [HR, technical, nontechnical] }
 *               Location: { type: string }
 *               EmploymentType: { type: string, enum: [fulltime, parttime, internship] }
 *               JobStatus:
 *                 type: string
 *                 enum: [Active, inactive, Closed]
 *                 description: |
 *                   Allowed transitions:
 *                   - Active → inactive
 *                   - inactive → Active or Closed
 *                   - Closed → (none)
 *     responses:
 *       200:
 *         description: Job updated successfully
 *       400:
 *         description: Invalid status transition
 *       403:
 *         description: Forbidden — not your job
 *       404:
 *         description: Job not found
 *   delete:
 *     summary: Delete a job posting (HR protected — owner only, Closed jobs cannot be deleted)
 *     tags: [HR Jobs (Public)]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Job deleted successfully
 *       400:
 *         description: Closed jobs cannot be deleted
 *       403:
 *         description: Forbidden — not your job
 *       404:
 *         description: Job not found
 */

/**
 * @swagger
 * /api/hr/api/dashboard:
 *   get:
 *     summary: HR recruiter dashboard — own jobs + application stats (HR protected)
 *     tags: [HR Jobs (Public)]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Dashboard metrics and jobs list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: object
 *                   properties:
 *                     metrics:
 *                       type: object
 *                       properties:
 *                         totalJobPosts: { type: integer }
 *                         activeJobPosts: { type: integer }
 *                         totalCandidatesApplied: { type: integer }
 *                         pendingInterview: { type: integer }
 *                         interviewCompleted: { type: integer }
 *                     jobs: { type: array, items: { $ref: '#/components/schemas/HRJobPosting' } }
 */

/**
 * @swagger
 * /api/hr/api/jobs/{id}/applications:
 *   get:
 *     summary: Get all applications for a specific job (HR protected — owner only)
 *     tags: [HR Jobs (Public)]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Job applications with stats
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Job not found
 */

/**
 * @swagger
 * /api/hr/api/applications/{appId}/status:
 *   put:
 *     summary: Update application status (HR protected — only for own job applications)
 *     tags: [HR Jobs (Public)]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: appId
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [Pending Review, Shortlisted, Interview Scheduled, Rejected]
 *     responses:
 *       200:
 *         description: Application status updated
 *       400:
 *         description: Invalid status value
 *       403:
 *         description: Forbidden
 */

// ─────────────────────────────────────────────
// SEGMENT 5 — ADMIN AUTH (rename existing tag)
// ─────────────────────────────────────────────

/**
 * @swagger
 * /api/admin/auth/login:
 *   post:
 *     summary: Log in to Admin Portal
 *     tags: [Admin Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, format: email, example: admin@hireedge.com }
 *               password: { type: string, example: adminpassword123 }
 *     responses:
 *       200:
 *         description: Login successful
 *         headers:
 *           Set-Cookie:
 *             description: Contains adminRefreshToken secure cookie
 *             schema: { type: string }
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/StandardSuccessResponse'
 *       400:
 *         description: Invalid input or credentials
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/StandardErrorResponse'
 */

/**
 * @swagger
 * /api/admin/auth/logout:
 *   post:
 *     summary: Log out of Admin Portal
 *     tags: [Admin Auth]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Logout successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/StandardSuccessResponse'
 */

/**
 * @swagger
 * /api/admin/auth/refresh:
 *   post:
 *     summary: Refresh Access Token
 *     tags: [Admin Auth]
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               refreshToken: { type: string }
 *     responses:
 *       200:
 *         description: Token refreshed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/StandardSuccessResponse'
 *       401:
 *         description: Refresh token invalid or expired
 */

/**
 * @swagger
 * /api/admin/auth/me:
 *   get:
 *     summary: Get current logged-in admin user details
 *     tags: [Admin Auth]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Current admin user object
 *       401:
 *         description: Not authenticated
 */

/**
 * @swagger
 * /api/admin/auth/change-password:
 *   put:
 *     summary: Change admin password
 *     tags: [Admin Auth]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [oldPassword, newPassword]
 *             properties:
 *               oldPassword: { type: string, example: OldPass@123 }
 *               newPassword: { type: string, minLength: 6, example: NewPass@456 }
 *     responses:
 *       200:
 *         description: Password changed successfully
 *       400:
 *         description: Old password incorrect
 */

/**
 * @swagger
 * /api/admin/dashboard:
 *   get:
 *     summary: Retrieve Comprehensive Dashboard Summary
 *     tags: [Admin Dashboard]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Dashboard summary data
 */

/**
 * @swagger
 * /api/admin/dashboard/stats:
 *   get:
 *     summary: Retrieve candidate registration and job counts
 *     tags: [Admin Dashboard]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Dashboard stats counts
 */

/**
 * @swagger
 * /api/admin/dashboard/revenue:
 *   get:
 *     summary: Retrieve total revenue and monthly sales history
 *     tags: [Admin Dashboard]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Revenue aggregate metrics
 */

/**
 * @swagger
 * /api/admin/candidates:
 *   get:
 *     summary: List Candidates for review
 *     tags: [Candidate Review]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: page
 *         in: query
 *         schema: { type: integer, default: 1 }
 *       - name: limit
 *         in: query
 *         schema: { type: integer, default: 10 }
 *       - name: search
 *         in: query
 *         schema: { type: string }
 *       - name: status
 *         in: query
 *         schema: { type: string, enum: [Pending, Under Review, Approved, Rejected] }
 *     responses:
 *       200:
 *         description: Candidates list
 */

/**
 * @swagger
 * /api/admin/candidates/{id}:
 *   get:
 *     summary: Get Candidate details with historical review logs
 *     tags: [Candidate Review]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Candidate details payload
 */

/**
 * @swagger
 * /api/admin/candidates/approve/{id}:
 *   put:
 *     summary: Approve Candidate registration
 *     tags: [Candidate Review]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               comments: { type: string, example: Credentials verified. Profile is valid. }
 *     responses:
 *       200:
 *         description: Candidate approved
 */

/**
 * @swagger
 * /api/admin/candidates/reject/{id}:
 *   put:
 *     summary: Reject Candidate registration with reasons
 *     tags: [Candidate Review]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               comments: { type: string, example: Resume document missing, please re-upload. }
 *     responses:
 *       200:
 *         description: Candidate rejected
 */

/**
 * @swagger
 * /api/admin/payments:
 *   get:
 *     summary: List Membership Payments
 *     tags: [Payment Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: page
 *         in: query
 *         schema: { type: integer, default: 1 }
 *       - name: limit
 *         in: query
 *         schema: { type: integer, default: 10 }
 *       - name: search
 *         in: query
 *         schema: { type: string }
 *       - name: status
 *         in: query
 *         schema: { type: string, enum: [PENDING, SUCCESS, FAILED, REFUNDED] }
 *     responses:
 *       200:
 *         description: Payments transaction array
 */

/**
 * @swagger
 * /api/admin/payments/{id}:
 *   get:
 *     summary: Get single payment by ID
 *     tags: [Payment Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Payment details
 */

/**
 * @swagger
 * /api/admin/payments/verify/{id}:
 *   put:
 *     summary: Verify manual bank transactions
 *     tags: [Payment Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               status: { type: string, enum: [SUCCESS, FAILED] }
 *               comments: { type: string }
 *     responses:
 *       200:
 *         description: Verification complete
 */

/**
 * @swagger
 * /api/admin/payments/refund/{id}:
 *   post:
 *     summary: Refund a payment
 *     tags: [Payment Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [reason]
 *             properties:
 *               reason: { type: string, example: Duplicate payment }
 *     responses:
 *       200:
 *         description: Refund processed
 */

/**
 * @swagger
 * /api/admin/jobs:
 *   get:
 *     summary: List Jobs
 *     tags: [Job Management]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Jobs list
 *   post:
 *     summary: Create New Job Posting
 *     tags: [Job Management]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Job'
 *     responses:
 *       201:
 *         description: Job created
 */

/**
 * @swagger
 * /api/admin/jobs/analytics:
 *   get:
 *     summary: Get job analytics and application counts
 *     tags: [Job Management]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Job analytics data
 */

/**
 * @swagger
 * /api/admin/jobs/{id}:
 *   get:
 *     summary: Get job by ID
 *     tags: [Job Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Job details
 *   put:
 *     summary: Update job posting
 *     tags: [Job Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               jobTitle: { type: string }
 *               location: { type: string }
 *               employmentType: { type: string, enum: [fulltime, parttime, internship] }
 *               status: { type: string, enum: [DRAFT, PUBLISHED, CLOSED, ARCHIVED] }
 *     responses:
 *       200:
 *         description: Job updated
 *   delete:
 *     summary: Delete job posting
 *     tags: [Job Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Job deleted
 */

/**
 * @swagger
 * /api/admin/enquiries:
 *   get:
 *     summary: List B2B Company leads
 *     tags: [Company Enquiry]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Enquiries retrieved
 */

/**
 * @swagger
 * /api/admin/enquiries/{id}:
 *   get:
 *     summary: Get enquiry by ID
 *     tags: [Company Enquiry]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Enquiry details
 *   put:
 *     summary: Update enquiry status or assigned executive
 *     tags: [Company Enquiry]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status: { type: string, enum: [NEW, IN_PROGRESS, CONVERTED, CLOSED] }
 *               assignedExecutiveId: { type: string }
 *     responses:
 *       200:
 *         description: Enquiry updated
 */

/**
 * @swagger
 * /api/admin/enquiries/{id}/notes:
 *   post:
 *     summary: Add a note to an enquiry
 *     tags: [Company Enquiry]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [text]
 *             properties:
 *               text: { type: string, example: "Followed up via email." }
 *     responses:
 *       200:
 *         description: Note added
 */

/**
 * @swagger
 * /api/admin/registration-fee:
 *   get:
 *     summary: Get Registration settings
 *     tags: [Website Management & Settings]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Fee details
 *   put:
 *     summary: Update Registration settings
 *     tags: [Website Management & Settings]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               feeAmount: { type: number }
 *               membershipDurationMonths: { type: integer }
 *               isEnabled: { type: boolean }
 *     responses:
 *       200:
 *         description: Settings saved
 */

/**
 * @swagger
 * /api/admin/website/stats:
 *   get:
 *     summary: Get website public metrics (candidate count, recruiter count, etc.)
 *     tags: [Website Management & Settings]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Website metrics
 *   put:
 *     summary: Update website public metrics
 *     tags: [Website Management & Settings]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [candidateCount, recruiterCount, jobCount, placementCount]
 *             properties:
 *               candidateCount: { type: integer, example: 5000 }
 *               recruiterCount: { type: integer, example: 200 }
 *               jobCount: { type: integer, example: 1500 }
 *               placementCount: { type: integer, example: 3200 }
 *     responses:
 *       200:
 *         description: Website metrics updated
 */

/**
 * @swagger
 * /api/admin/sub-admins:
 *   get:
 *     summary: List Sub-Admins (Super Admin Only)
 *     tags: [Sub-Admin Management]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Sub admins profiles
 *   post:
 *     summary: Create Sub-Admin Account (Super Admin Only)
 *     tags: [Sub-Admin Management]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             properties:
 *               fullName: { type: string }
 *               email: { type: string }
 *               password: { type: string }
 *               mobileNumber: { type: string }
 *               expiryDate: { type: string, format: date }
 *               accessControl: { type: array, items: { type: object } }
 *     responses:
 *       201:
 *         description: Sub admin created
 */

/**
 * @swagger
 * /api/admin/sub-admins/{id}:
 *   get:
 *     summary: Get sub-admin by ID
 *     tags: [Sub-Admin Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Sub-admin details
 *   put:
 *     summary: Update sub-admin profile
 *     tags: [Sub-Admin Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName: { type: string }
 *               mobileNumber: { type: string }
 *               expiryDate: { type: string, format: date }
 *     responses:
 *       200:
 *         description: Sub-admin updated
 *   delete:
 *     summary: Delete sub-admin
 *     tags: [Sub-Admin Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Sub-admin deleted
 */

/**
 * @swagger
 * /api/admin/sub-admins/{id}/status:
 *   put:
 *     summary: Toggle sub-admin active/inactive status
 *     tags: [Sub-Admin Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status: { type: string, enum: [Active, Inactive] }
 *     responses:
 *       200:
 *         description: Status toggled
 */

/**
 * @swagger
 * /api/admin/sub-admins/{id}/access-control:
 *   put:
 *     summary: Update sub-admin page access permissions
 *     tags: [Sub-Admin Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [accessControl]
 *             properties:
 *               accessControl:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     page: { type: string, enum: [dashboard, accountCreationStatus, accountReviewStatus, registrationFeeStatus, websiteUpdates, jobManagement, companyEnquiries, paymentManagement, adminSetting] }
 *                     access: { type: boolean }
 *                     viewOnly: { type: boolean }
 *                     editAccess: { type: boolean }
 *     responses:
 *       200:
 *         description: Access control updated
 */

// ─────────────────────────────────────────────
// SEGMENT 6 — SUPPORT TEAM MANAGEMENT (Super Admin)
// ─────────────────────────────────────────────

/**
 * @swagger
 * /api/admin/support-team:
 *   get:
 *     summary: List all support executives (Super Admin only)
 *     tags: [Support Team Management]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Support team list
 *   post:
 *     summary: Create support executive account (Super Admin only)
 *     tags: [Support Team Management]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [fullName, email, password, expiryDate]
 *             properties:
 *               fullName: { type: string }
 *               email: { type: string, format: email }
 *               password: { type: string, minLength: 6 }
 *               mobileNumber: { type: string }
 *               expiryDate: { type: string, format: date }
 *               passingYearAccess:
 *                 type: object
 *                 properties:
 *                   fromYear: { type: integer, example: 2020 }
 *                   toYear: { type: integer, example: 2028 }
 *               experienceAccess: { type: array, items: { type: string } }
 *               databaseAccess: { type: string, enum: [all, custom] }
 *               serialNumberRange:
 *                 type: object
 *                 properties:
 *                   fromSerial: { type: integer }
 *                   toSerial: { type: integer }
 *     responses:
 *       201:
 *         description: Support executive created
 */

/**
 * @swagger
 * /api/admin/support-team/{id}:
 *   get:
 *     summary: Get support executive by ID
 *     tags: [Support Team Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Support executive details
 *   put:
 *     summary: Update support executive
 *     tags: [Support Team Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName: { type: string }
 *               mobileNumber: { type: string }
 *               expiryDate: { type: string, format: date }
 *     responses:
 *       200:
 *         description: Support executive updated
 *   delete:
 *     summary: Delete support executive
 *     tags: [Support Team Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Support executive deleted
 */

/**
 * @swagger
 * /api/admin/support-team/{id}/status:
 *   put:
 *     summary: Toggle support executive active/inactive status
 *     tags: [Support Team Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status: { type: string, enum: [Active, Inactive] }
 *     responses:
 *       200:
 *         description: Status updated
 */

// ─────────────────────────────────────────────
// SEGMENT 7 — HR RECRUITER MANAGEMENT (Super Admin)
// ─────────────────────────────────────────────

/**
 * @swagger
 * /api/admin/hr-recruiters:
 *   get:
 *     summary: List all HR recruiters (Super Admin only)
 *     tags: [HR Recruiter Management]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Recruiters list
 *   post:
 *     summary: Create HR recruiter account (Super Admin only)
 *     tags: [HR Recruiter Management]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [fullName, email, password, expiryDate]
 *             properties:
 *               fullName: { type: string }
 *               email: { type: string, format: email }
 *               password: { type: string, minLength: 6 }
 *               mobileNumber: { type: string }
 *               expiryDate: { type: string, format: date }
 *     responses:
 *       201:
 *         description: HR recruiter created
 */

/**
 * @swagger
 * /api/admin/hr-recruiters/{id}:
 *   get:
 *     summary: Get HR recruiter by ID
 *     tags: [HR Recruiter Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Recruiter details
 *   put:
 *     summary: Update HR recruiter
 *     tags: [HR Recruiter Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName: { type: string }
 *               mobileNumber: { type: string }
 *               expiryDate: { type: string, format: date }
 *     responses:
 *       200:
 *         description: Recruiter updated
 *   delete:
 *     summary: Delete HR recruiter
 *     tags: [HR Recruiter Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Recruiter deleted
 */

/**
 * @swagger
 * /api/admin/hr-recruiters/{id}/status:
 *   put:
 *     summary: Toggle HR recruiter active/inactive status
 *     tags: [HR Recruiter Management]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status: { type: string, enum: [Active, Inactive] }
 *     responses:
 *       200:
 *         description: Status updated
 */


/**
 * @swagger
 * /hr/Enquires
 *   post:
 *     summary: Create a new company enquiry
 *     tags: [Company Enquiry]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [CompanyName, CompanyWebsite, CompanySize, ContactPersonName, BusinessEmailID, PhoneNumber, Industry, NumberOfPositionToHire, JobDesignation, ExperienceRequired, NeedYourServiceIn, PointOfDiscuissionForCallBAckRequest]
 *             properties:
 *               CompanyName: { type: string }
 *               CompanyWebsite: { type: string }
 *               CompanySize: { type: string }
 *               ContactPersonName: { type: string }
 *               BusinessEmailID: { type: string, format: email }
 *               PhoneNumber: { type: string }
 *               Industry: { type: string, enum: [IT, Finance, Healthcare, Education, Manufacturing, Retail, Other] }
 *               NumberOfPositionToHire: { type: integer }
 *               JobDesignation: { type: string }
 *               ExperienceRequired: { type: string }
 *               NeedYourServiceIn: { type: string, enum: [Campus Hiring, Lateral Hiring, Internship Hiring] }
 *               PointOfDiscuissionForCallBAckRequest: { type: string }
 *     responses:
 *       201:
 *         description: Company enquiry created successfully
 *       400:
 *         description: Bad request
 * 
 *   get:
 *     summary: Get all company enquiries
 *     tags: [Company Enquiry]
 *     responses:
 *       200:
 *         description: Company enquiries list
 *       404:
 *         description: No company enquiries found
 * 
 * 
 *  */


/**
 * @swagger
 * /api/pre-application/submit-form:
 *   post:
 *     summary: Submit Pre-Application Form
 *     tags: [Pre-Application Form]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - email
 *               - whatsapp_no
 *               - birthplace_state
 *               - qualification
 *               - specialization
 *               - college_name
 *               - college_state
 *               - passing_year
 *               - preferred_time
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: John
 *               last_name:
 *                 type: string
 *                 example: Doe
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               whatsapp_no:
 *                 type: string
 *                 example: "9876543210"
 *               alternate_phone:
 *                 type: string
 *                 example: "9123456780"
 *               birthplace_state:
 *                 type: string
 *                 example: Madhya Pradesh
 *               qualification:
 *                 type: string
 *                 example: B.Tech
 *               specialization:
 *                 type: string
 *                 example: Computer Science
 *               college_name:
 *                 type: string
 *                 example: ABC Institute of Technology
 *               college_state:
 *                 type: string
 *                 example: Madhya Pradesh
 *               passing_year:
 *                 type: string
 *                 example: "2025"
 *               preferred_time:
 *                 type: string
 *                 example: Morning
 *               verified:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Pre-application form submitted successfully
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /api/accounts/register:
 *   post:
 *     summary: Register New User Account
 *     tags: [Accounts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - confirm_password
 *               - role
 *               - code
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: "123456"
 *               confirm_password:
 *                 type: string
 *                 example: "123456"
 *               role:
 *                 type: string
 *                 example: student
 *               code:
 *                 type: string
 *                 example: REF123456
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /api/accounts/login:
 *   post:
 *     summary: Login User Account
 *     tags: [Accounts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid email or password
 *       403:
 *         description: Email verification required
 */

/**
 * @swagger
 * /api/accounts/otp/request:
 *   post:
 *     summary: Request OTP
 *     tags: [Accounts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - purpose
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               purpose:
 *                 type: string
 *                 enum:
 *                   - email_verification
 *                   - password_reset
 *                   - login_otp
 *                 example: email_verification
 *     responses:
 *       200:
 *         description: OTP sent successfully
 *       400:
 *         description: User not found or invalid request
 */

/**
 * @swagger
 * /api/accounts/otp/verify:
 *   post:
 *     summary: Verify OTP
 *     tags: [Accounts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *               - purpose
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               otp:
 *                 type: string
 *                 example: "123456"
 *               purpose:
 *                 type: string
 *                 enum:
 *                   - email_verification
 *                   - login_otp
 *                   - password_reset
 *                 example: email_verification
 *     responses:
 *       200:
 *         description: OTP verified successfully
 *       400:
 *         description: Invalid or expired OTP
 */

/**
 * @swagger
 * /api/accounts/password-reset:
 *   post:
 *     summary: Reset User Password
 *     tags: [Accounts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - new_password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               new_password:
 *                 type: string
 *                 example: newpassword123
 *     responses:
 *       200:
 *         description: Password reset successfully
 *       400:
 *         description: User not found or OTP verification required
 */

/**
 * @swagger
 * /api/accounts/google:
 *   post:
 *     summary: Authenticate User with Google
 *     tags: [Accounts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id_token
 *             properties:
 *               id_token:
 *                 type: string
 *                 example: google_id_token_here
 *               role:
 *                 type: string
 *                 example: student
 *                 description: Required only for first-time Google login
 *     responses:
 *       200:
 *         description: Google authentication successful
 *       400:
 *         description: Invalid token, role mismatch, or missing role
 *       500:
 *         description: Google OAuth configuration error
 */

/**
 * @swagger
 * /api/accounts/refresh:
 *   post:
 *     summary: Refresh Access Token
 *     tags: [Accounts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refresh
 *             properties:
 *               refresh:
 *                 type: string
 *                 example: your_refresh_token_here
 *     responses:
 *       200:
 *         description: Access token refreshed successfully
 *       400:
 *         description: Token is invalid or expired
 */

/**
 * @swagger
 * /api/student/profile/personal:
 *   put:
 *     summary: Update Personal Details (Full)
 *     tags: [Student Dashboard]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Personal details updated successfully
 *
 *   patch:
 *     summary: Update Personal Details (Partial)
 *     tags: [Student Dashboard]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Personal details updated successfully
 */

/**
 * @swagger
 * /api/student/profile/education:
 *   put:
 *     summary: Update Education Details (Full)
 *     tags: [Student Dashboard]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Education details updated successfully
 *
 *   patch:
 *     summary: Update Education Details (Partial)
 *     tags: [Student Dashboard]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Education details updated successfully
 */

/**
 * @swagger
 * /api/student/profile/career:
 *   put:
 *     summary: Update Career Preferences (Full)
 *     tags: [Student Dashboard]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Career preferences updated successfully
 *
 *   patch:
 *     summary: Update Career Preferences (Partial)
 *     tags: [Student Dashboard]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Career preferences updated successfully
 */
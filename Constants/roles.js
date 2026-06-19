/**
 * Authentication Roles
 */
const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  SUB_ADMIN: "SUB_ADMIN",
  SUPPORT_EXECUTIVE: "SUPPORT_EXECUTIVE",
  HR_RECRUITER: "HR_RECRUITER",
};

/**
 * Page Access Constants for Sub-Admins
 */
const PAGES = {
  DASHBOARD: "dashboard",
  ACCOUNT_CREATION_STATUS: "accountCreationStatus",
  ACCOUNT_REVIEW_STATUS: "accountReviewStatus",
  REGISTRATION_FEE_STATUS: "registrationFeeStatus",
  WEBSITE_UPDATES: "websiteUpdates",
  JOB_MANAGEMENT: "jobManagement",
  COMPANY_ENQUIRIES: "companyEnquiries",
  PAYMENT_MANAGEMENT: "paymentManagement",
  ADMIN_SETTING: "adminSetting",
};

module.exports = {
  ROLES,
  PAGES,
};

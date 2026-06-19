/**
 * Payment Statuses
 */
const PAYMENT_STATUS = {
  PENDING: "PENDING",
  SUCCESS: "SUCCESS",
  FAILED: "FAILED",
  REFUNDED: "REFUNDED",
};

/**
 * Job Statuses
 */
const JOB_STATUS = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  CLOSED: "CLOSED",
  ARCHIVED: "ARCHIVED",
};

/**
 * Company Enquiry Statuses
 */
const ENQUIRY_STATUS = {
  NEW: "NEW",
  IN_PROGRESS: "IN_PROGRESS",
  CONVERTED: "CONVERTED",
  CLOSED: "CLOSED",
};

/**
 * User / Sub-Admin Statuses
 */
const USER_STATUS = {
  ACTIVE: "Active",
  INACTIVE: "Inactive",
};

module.exports = {
  PAYMENT_STATUS,
  JOB_STATUS,
  ENQUIRY_STATUS,
  USER_STATUS,
};

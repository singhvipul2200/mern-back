const cron = require("node-cron");
const RecruiterDetail = require("../Models/RecruiterDetail");
const NotificationTriggerService = require("../Services/NotificationTriggerService");

/**
 * Scheduled Job: Check for expiring recruiter accounts daily
 * Runs every day at 9:00 AM
 * Sends warning notifications for accounts expiring in 7 days or 30 days
 */
const scheduleRecruiterExpiryCheck = () => {
  // Cron expression: "0 9 * * *" = Every day at 9:00 AM
  // For testing: "*/5 * * * *" = Every 5 minutes
  cron.schedule("0 9 * * *", async () => {
    try {
      console.log("[CRON] Running recruiter expiry check at", new Date().toISOString());

      const today = new Date();
      
      // Calculate 7 days from now
      const sevenDaysFromNow = new Date();
      sevenDaysFromNow.setDate(today.getDate() + 7);
      sevenDaysFromNow.setHours(23, 59, 59, 999);

      // Calculate 30 days from now
      const thirtyDaysFromNow = new Date();
      thirtyDaysFromNow.setDate(today.getDate() + 30);
      thirtyDaysFromNow.setHours(23, 59, 59, 999);

      // Find recruiters expiring in 7 days
      const recruitersExpiring7Days = await RecruiterDetail.find({
        expiryDate: {
          $gte: today,
          $lte: sevenDaysFromNow,
        },
      }).populate("adminUser");

      // Find recruiters expiring in 30 days (but not in 7 days to avoid duplicate notifications)
      const recruitersExpiring30Days = await RecruiterDetail.find({
        expiryDate: {
          $gt: sevenDaysFromNow,
          $lte: thirtyDaysFromNow,
        },
      }).populate("adminUser");

      // Send 7-day warnings
      for (const recruiter of recruitersExpiring7Days) {
        if (recruiter.adminUser && recruiter.adminUser.status === "Active") {
          const daysLeft = Math.ceil(
            (new Date(recruiter.expiryDate) - today) / (1000 * 60 * 60 * 24)
          );
          
          console.log(
            `[CRON] Sending 7-day expiry warning to ${recruiter.adminUser.email} (${daysLeft} days left)`
          );
          
          await NotificationTriggerService.notifyExpiryWarning(recruiter, daysLeft);
        }
      }

      // Send 30-day warnings
      for (const recruiter of recruitersExpiring30Days) {
        if (recruiter.adminUser && recruiter.adminUser.status === "Active") {
          const daysLeft = Math.ceil(
            (new Date(recruiter.expiryDate) - today) / (1000 * 60 * 60 * 24)
          );
          
          console.log(
            `[CRON] Sending 30-day expiry warning to ${recruiter.adminUser.email} (${daysLeft} days left)`
          );
          
          await NotificationTriggerService.notifyExpiryWarning(recruiter, daysLeft);
        }
      }

      console.log(
        `[CRON] Expiry check complete. Sent ${recruitersExpiring7Days.length + recruitersExpiring30Days.length} notifications.`
      );
    } catch (error) {
      console.error("[CRON] Error in recruiter expiry check:", error.message);
      // Don't throw - cron jobs should not crash the application
    }
  });

  console.log("[CRON] Recruiter expiry check scheduled (runs daily at 9:00 AM)");
};

module.exports = scheduleRecruiterExpiryCheck;

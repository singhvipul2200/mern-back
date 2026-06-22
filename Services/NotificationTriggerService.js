const NotificationService = require("./NotificationService");
const MailSender = require("../Config/MailSender");

/**
 * Notification Trigger Service
 * Handles automatic notification creation and sending for recruiter events
 * Supports multiple channels: In-App, Email, SMS
 */
class NotificationTriggerService {
  /**
   * Send welcome notification when recruiter account is created
   * @param {Object} recruiterDetail - The recruiter detail object with populated adminUser
   */
  async notifyRecruiterCreated(recruiterDetail) {
    try {
      const { adminUser, expiryDate } = recruiterDetail;

      if (!adminUser) {
        console.error("NotificationTrigger: adminUser not populated");
        return;
      }

      // Create In-App notification
      await NotificationService.create({
        recipient: adminUser._id,
        recipientModel: "AdminUser",
        title: "Welcome to HireEdge Recruiter Portal!",
        message: `Your recruiter account has been successfully created. Your account is valid until ${new Date(expiryDate).toDateString()}.`,
        channel: "In-App",
      });

      // Send welcome email
      try {
        await MailSender.sendMail({
          to: adminUser.email,
          subject: "Welcome to HireEdge Recruiter Portal",
          html: `
            <!DOCTYPE html>
            <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; }
                .content { padding: 20px; background-color: #f9f9f9; }
                .footer { text-align: center; padding: 20px; font-size: 12px; color: #777; }
                .button { background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; display: inline-block; margin: 10px 0; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>Welcome to HireEdge!</h1>
                </div>
                <div class="content">
                  <h2>Hello ${adminUser.fullName},</h2>
                  <p>Your recruiter account has been successfully created on the HireEdge platform.</p>
                  
                  <h3>Account Details:</h3>
                  <ul>
                    <li><strong>Email:</strong> ${adminUser.email}</li>
                    <li><strong>Role:</strong> Recruiter</li>
                    <li><strong>Account Valid Until:</strong> ${new Date(expiryDate).toDateString()}</li>
                  </ul>
                  
                  <p>You can now login to the recruiter portal and start posting jobs, reviewing candidates, and managing your hiring process.</p>
                  
                  <p><strong>Note:</strong> If you didn't receive your password separately, please contact the administrator.</p>
                  
                  <p>Best regards,<br>The HireEdge Team</p>
                </div>
                <div class="footer">
                  <p>This is an automated message. Please do not reply to this email.</p>
                </div>
              </div>
            </body>
            </html>
          `,
        });
      } catch (emailError) {
        console.error("Failed to send welcome email:", emailError.message);
        // Don't throw - email failure shouldn't break the flow
      }
    } catch (error) {
      console.error("Error in notifyRecruiterCreated:", error);
      // Fail silently to avoid breaking recruiter creation
    }
  }

  /**
   * Notify recruiter when account status changes (Active/Inactive)
   * @param {Object} recruiterDetail - The recruiter detail object with populated adminUser
   * @param {string} newStatus - The new status ("Active" or "Inactive")
   */
  async notifyStatusChange(recruiterDetail, newStatus) {
    try {
      const { adminUser } = recruiterDetail;

      if (!adminUser) {
        console.error("NotificationTrigger: adminUser not populated");
        return;
      }

      const isActivated = newStatus === "Active";
      const title = isActivated ? "Account Activated" : "Account Deactivated";
      const message = isActivated
        ? "Your recruiter account has been activated. You can now access all features."
        : "Your recruiter account has been deactivated. Please contact the administrator for more information.";

      // Create In-App notification
      await NotificationService.create({
        recipient: adminUser._id,
        recipientModel: "AdminUser",
        title,
        message,
        channel: "In-App",
      });

      // Send email notification
      try {
        await MailSender.sendMail({
          to: adminUser.email,
          subject: `HireEdge Account ${title}`,
          html: `
            <!DOCTYPE html>
            <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background-color: ${isActivated ? "#4CAF50" : "#f44336"}; color: white; padding: 20px; text-align: center; }
                .content { padding: 20px; background-color: #f9f9f9; }
                .footer { text-align: center; padding: 20px; font-size: 12px; color: #777; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>${title}</h1>
                </div>
                <div class="content">
                  <h2>Hello ${adminUser.fullName},</h2>
                  <p>${message}</p>
                  ${!isActivated ? '<p><strong>Reason:</strong> If you believe this is a mistake, please contact your administrator immediately.</p>' : ''}
                  <p>Best regards,<br>The HireEdge Team</p>
                </div>
                <div class="footer">
                  <p>This is an automated message. Please do not reply to this email.</p>
                </div>
              </div>
            </body>
            </html>
          `,
        });
      } catch (emailError) {
        console.error("Failed to send status change email:", emailError.message);
      }
    } catch (error) {
      console.error("Error in notifyStatusChange:", error);
    }
  }

  /**
   * Notify recruiter when account is expiring soon
   * @param {Object} recruiterDetail - The recruiter detail object with populated adminUser
   * @param {number} daysLeft - Days remaining until expiry
   */
  async notifyExpiryWarning(recruiterDetail, daysLeft) {
    try {
      const { adminUser, expiryDate } = recruiterDetail;

      if (!adminUser) {
        console.error("NotificationTrigger: adminUser not populated");
        return;
      }

      // Create In-App notification
      await NotificationService.create({
        recipient: adminUser._id,
        recipientModel: "AdminUser",
        title: "Account Expiring Soon",
        message: `Your recruiter account will expire in ${daysLeft} days (on ${new Date(expiryDate).toDateString()}). Please contact the administrator for account renewal.`,
        channel: "In-App",
      });

      // Send warning email
      try {
        await MailSender.sendMail({
          to: adminUser.email,
          subject: "HireEdge Account Expiring Soon - Action Required",
          html: `
            <!DOCTYPE html>
            <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background-color: #ff9800; color: white; padding: 20px; text-align: center; }
                .content { padding: 20px; background-color: #f9f9f9; }
                .warning { background-color: #fff3cd; border-left: 4px solid #ff9800; padding: 15px; margin: 15px 0; }
                .footer { text-align: center; padding: 20px; font-size: 12px; color: #777; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>⚠️ Account Expiry Notice</h1>
                </div>
                <div class="content">
                  <h2>Hello ${adminUser.fullName},</h2>
                  
                  <div class="warning">
                    <strong>Important:</strong> Your HireEdge recruiter account will expire in <strong>${daysLeft} days</strong>.
                  </div>
                  
                  <p><strong>Expiry Date:</strong> ${new Date(expiryDate).toDateString()}</p>
                  
                  <p>After expiry, you will no longer be able to:</p>
                  <ul>
                    <li>Post new job openings</li>
                    <li>Review candidate applications</li>
                    <li>Access recruiter dashboard</li>
                    <li>Manage existing job posts</li>
                  </ul>
                  
                  <p><strong>Action Required:</strong> Please contact your administrator to renew your account before the expiry date.</p>
                  
                  <p>Best regards,<br>The HireEdge Team</p>
                </div>
                <div class="footer">
                  <p>This is an automated message. Please do not reply to this email.</p>
                </div>
              </div>
            </body>
            </html>
          `,
        });
      } catch (emailError) {
        console.error("Failed to send expiry warning email:", emailError.message);
      }
    } catch (error) {
      console.error("Error in notifyExpiryWarning:", error);
    }
  }

  /**
   * Notify recruiter when permissions are updated
   * @param {Object} recruiterDetail - The recruiter detail object with populated adminUser
   */
  async notifyPermissionsUpdated(recruiterDetail) {
    try {
      const { adminUser } = recruiterDetail;

      if (!adminUser) {
        console.error("NotificationTrigger: adminUser not populated");
        return;
      }

      // Create In-App notification
      await NotificationService.create({
        recipient: adminUser._id,
        recipientModel: "AdminUser",
        title: "Account Permissions Updated",
        message: "Your account permissions have been updated by the administrator. Please check your access levels.",
        channel: "In-App",
      });

      // Email notification (optional, can be disabled if too frequent)
      try {
        await MailSender.sendMail({
          to: adminUser.email,
          subject: "HireEdge Account Permissions Updated",
          html: `
            <!DOCTYPE html>
            <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background-color: #2196F3; color: white; padding: 20px; text-align: center; }
                .content { padding: 20px; background-color: #f9f9f9; }
                .footer { text-align: center; padding: 20px; font-size: 12px; color: #777; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>Permissions Updated</h1>
                </div>
                <div class="content">
                  <h2>Hello ${adminUser.fullName},</h2>
                  <p>Your account permissions have been updated by the administrator.</p>
                  <p>If you experience any access issues or have questions about your permissions, please contact the administrator.</p>
                  <p>Best regards,<br>The HireEdge Team</p>
                </div>
                <div class="footer">
                  <p>This is an automated message. Please do not reply to this email.</p>
                </div>
              </div>
            </body>
            </html>
          `,
        });
      } catch (emailError) {
        console.error("Failed to send permissions update email:", emailError.message);
      }
    } catch (error) {
      console.error("Error in notifyPermissionsUpdated:", error);
    }
  }

  /**
   * Notify recruiter when a student applies to their job
   * @param {string} recruiterId - The recruiter's AdminUser ID
   * @param {Object} jobData - Job information
   * @param {Object} candidateData - Student information
   */
  async notifyNewJobApplication(recruiterId, jobData, candidateData) {
    try {
      const { jobTitle, _id: jobId } = jobData;
      const { fullName, email } = candidateData;

      // Create In-App notification
      await NotificationService.create({
        recipient: recruiterId,
        recipientModel: "AdminUser",
        title: "New Job Application Received",
        message: `${fullName} has applied for ${jobTitle}. Review their application now.`,
        channel: "In-App",
      });

      // Send email notification
      try {
        const recruiter = await require("../Models/AdminUser").findById(recruiterId);
        
        if (recruiter && recruiter.email) {
          await MailSender.sendMail({
            to: recruiter.email,
            subject: `New Application for ${jobTitle}`,
            html: `
              <!DOCTYPE html>
              <html>
              <head>
                <style>
                  body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                  .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                  .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; }
                  .content { padding: 20px; background-color: #f9f9f9; }
                  .candidate-box { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #4CAF50; }
                  .footer { text-align: center; padding: 20px; font-size: 12px; color: #777; }
                  .button { background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; display: inline-block; margin: 10px 0; border-radius: 5px; }
                </style>
              </head>
              <body>
                <div class="container">
                  <div class="header">
                    <h1>🎉 New Job Application!</h1>
                  </div>
                  <div class="content">
                    <h2>Hello ${recruiter.fullName},</h2>
                    <p>Great news! You have received a new application for your job posting.</p>
                    
                    <div class="candidate-box">
                      <h3>Candidate Details:</h3>
                      <ul>
                        <li><strong>Name:</strong> ${fullName}</li>
                        <li><strong>Email:</strong> ${email}</li>
                        <li><strong>Job Applied:</strong> ${jobTitle}</li>
                      </ul>
                    </div>
                    
                    <p>Login to your recruiter dashboard to review the application and candidate profile.</p>
                    
                    <p>Best regards,<br>The HireEdge Team</p>
                  </div>
                  <div class="footer">
                    <p>This is an automated message. Please do not reply to this email.</p>
                  </div>
                </div>
              </body>
              </html>
            `,
          });
        }
      } catch (emailError) {
        console.error("Failed to send new application email:", emailError.message);
      }
    } catch (error) {
      console.error("Error in notifyNewJobApplication:", error);
    }
  }

  /**
   * Notify student when their application status is updated
   * @param {string} studentId - The student's ID
   * @param {Object} jobData - Job information
   * @param {string} newStatus - The new application status
   * @param {string} feedback - Optional feedback from recruiter
   */
  async notifyApplicationStatusUpdate(studentId, jobData, newStatus, feedback = "") {
    try {
      const { jobTitle } = jobData;
      
      const statusMessages = {
        "Pending Review": "Your application is under review",
        "Shortlisted": "Congratulations! You've been shortlisted",
        "Interview Scheduled": "Your interview has been scheduled",
        "Rejected": "Application status updated",
        "Selected": "Congratulations! You've been selected",
      };

      const title = statusMessages[newStatus] || "Application Status Updated";
      const message = `Your application for ${jobTitle} status: ${newStatus}${feedback ? `. ${feedback}` : ""}`;

      // Create In-App notification
      await NotificationService.create({
        recipient: studentId,
        recipientModel: "StudentSignup",
        title,
        message,
        channel: "In-App",
      });

      // Send email notification
      try {
        const student = await require("../Models/StudentSignup").findById(studentId);
        
        if (student && student.email) {
          const isPositive = ["Shortlisted", "Interview Scheduled", "Selected"].includes(newStatus);
          const isNegative = newStatus === "Rejected";
          
          await MailSender.sendMail({
            to: student.email,
            subject: `Application Update: ${jobTitle}`,
            html: `
              <!DOCTYPE html>
              <html>
              <head>
                <style>
                  body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                  .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                  .header { background-color: ${isPositive ? "#4CAF50" : isNegative ? "#f44336" : "#2196F3"}; color: white; padding: 20px; text-align: center; }
                  .content { padding: 20px; background-color: #f9f9f9; }
                  .status-box { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid ${isPositive ? "#4CAF50" : isNegative ? "#f44336" : "#2196F3"}; }
                  .footer { text-align: center; padding: 20px; font-size: 12px; color: #777; }
                </style>
              </head>
              <body>
                <div class="container">
                  <div class="header">
                    <h1>${isPositive ? "🎉" : ""} ${title}</h1>
                  </div>
                  <div class="content">
                    <h2>Hello ${student.fullName},</h2>
                    <p>We have an update regarding your job application.</p>
                    
                    <div class="status-box">
                      <h3>Application Status:</h3>
                      <ul>
                        <li><strong>Job Title:</strong> ${jobTitle}</li>
                        <li><strong>Status:</strong> ${newStatus}</li>
                        ${feedback ? `<li><strong>Feedback:</strong> ${feedback}</li>` : ""}
                      </ul>
                    </div>
                    
                    ${isPositive ? "<p><strong>Next Steps:</strong> The recruiter will contact you soon with further details.</p>" : ""}
                    ${isNegative ? "<p>We encourage you to apply for other opportunities on our platform. Best of luck!</p>" : ""}
                    
                    <p>You can check your application status anytime by logging into your student dashboard.</p>
                    
                    <p>Best regards,<br>The HireEdge Team</p>
                  </div>
                  <div class="footer">
                    <p>This is an automated message. Please do not reply to this email.</p>
                  </div>
                </div>
              </body>
              </html>
            `,
          });
        }
      } catch (emailError) {
        console.error("Failed to send application status email:", emailError.message);
      }
    } catch (error) {
      console.error("Error in notifyApplicationStatusUpdate:", error);
    }
  }
}

module.exports = new NotificationTriggerService();

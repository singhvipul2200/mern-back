// const nodemailer = require("nodemailer");
// const AppError = require("../errors/AppError");
// const {HttpStatusCode} = require("axios");
// const dns = require("dns");

// class EmailService {
//     constructor() {
//         dns.setDefaultResultOrder("ipv4first");
//         const host = process.env.MAIL_HOST;
//         const port = Number(process.env.MAIL_PORT);
//         const secure = process.env.MAIL_SECURE === "true";
//         const user = process.env.MAIL_USER;
//         const pass = process.env.MAIL_PASS;

//         console.log("Email Configured: --------");
//         console.log("Host: " + host);
//         console.log("Port: " + port);
//         console.log("Secure: " + secure);
//         console.log("User: " + user);
//         console.log("Password: " + pass);

//         this.transporter = nodemailer.createTransport({
//             host: host,
//             port: port,
//             secure: secure,
//             family: 4,
//             auth: {
//                 user: user,
//                 pass: pass,
//             },
//             connectionTimeout: 10000,
//             greetingTimeout: 10000,
//             socketTimeout: 10000,
//         });

//         this.transporter.verify((error) => {
//             if (error) {
//                 console.error("Email configuration failed:", error.message);
//             } else {
//                 console.log("Email server is ready");
//             }
//         });
//     }

//     async sendEmail({to, subject, html, text}) {
//         try {
//             const mailOptions = {
//                 from: process.env.MAIL_USER,
//                 to,
//                 subject,
//                 ...(html ? {html} : {text}),
//             };

//             console.log("Email send to: " + to);

//             return await this.transporter.sendMail(mailOptions);
//         } catch (error) {
//             console.log("Email send failed:" + error.message);
//             console.log(error);
//             throw new AppError(`Could not send email to ${to}`, HttpStatusCode.InternalServerError
//                 , "EMAIL_DELIVERY_FAILED");
//         }
//     }
// }

// module.exports = new EmailService();


const sgMail = require('@sendgrid/mail');

/**
 * EmailService - Centralized email sending service using SendGrid.
 *
 * This is the SINGLE source of truth for all outbound emails.
 * All other services should import this module to send emails.
 */
class EmailService {
    constructor() {
        this._initialized = false;
    }

    /**
     * Lazy-initialize SendGrid with API Key.
     */
    _init() {
        if (!this._initialized) {
            sgMail.setApiKey(process.env.SENDGRID_API_KEY || '');
            this._initialized = true;
        }
    }

    /**
     * Primary method — send an email with a structured options object.
     * @param {Object} options
     * @param {string} options.to - Recipient email address
     * @param {string} options.subject - Email subject line
     * @param {string} [options.html] - HTML body (takes priority)
     * @param {string} [options.text] - Plain text body (fallback)
     */
    async sendEmail({ to, subject, html, text }) {
        this._init();

        const fromEmail = process.env.MAIL_FROM || 'support@hireedge.com';

        const msg = {
            to,
            from: `"HireEdge" <${fromEmail}>`,
            subject,
            ...(html ? { html } : { text }),
        };

        try {
            const response = await sgMail.send(msg);
            return response;
        } catch (error) {
            console.error("SendGrid Email Error:", error);
            if (error.response) {
                console.error(error.response.body);
            }
            throw error;
        }
    }

    /**
     * Backward-compatible positional-argument method.
     * Replaces the old Config/MailSender function signature.
     * @param {string} email - Recipient
     * @param {string} title - Subject
     * @param {string} body  - HTML body
     */
    async send(email, title, body) {
        return this.sendEmail({ to: email, subject: title, html: body });
    }

    /**
     * Alias so callers using `EmailService.sendMail({...})` keep working.
     */
    async sendMail(options) {
        return this.sendEmail(options);
    }
}

module.exports = new EmailService();

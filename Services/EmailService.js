const nodemailer = require("nodemailer");

class EmailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS,
            },
        });
    }

    async sendEmail({to, subject, html, text}) {
        const mailOptions = {
            from: `"No Reply" <${process.env.MAIL_USER}>`,
            to,
            subject,
            ...(html ? {html} : {text}),
        };

        return await this.transporter.sendMail(mailOptions);
    }
}

module.exports = new EmailService();
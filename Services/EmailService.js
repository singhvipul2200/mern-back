const nodemailer = require("nodemailer");

class EmailService {
    constructor() {
        const mailPort = Number(process.env.MAIL_PORT || 587);

        this.transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            port: mailPort,
            secure: process.env.MAIL_SECURE === "true",
            family: 4,
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS?.replace(/\s/g, ""),
            },
            connectionTimeout: 10000,
            greetingTimeout: 10000,
            socketTimeout: 10000,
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

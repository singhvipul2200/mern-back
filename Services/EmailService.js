const nodemailer = require("nodemailer");
const AppError = require("../errors/AppError");
const {HttpStatusCode} = require("axios");
const dns = require("dns");

class EmailService {
    constructor() {
        dns.setDefaultResultOrder("ipv4first");
        const host = process.env.MAIL_HOST;
        const port = Number(process.env.MAIL_PORT);
        const secure = process.env.MAIL_SECURE === "true";
        const user = process.env.MAIL_USER;
        const pass = process.env.MAIL_PASS;

        console.log("Email Configured: --------");
        console.log("Host: " + host);
        console.log("Port: " + port);
        console.log("Secure: " + secure);
        console.log("User: " + user);
        console.log("Password: " + pass);

        this.transporter = nodemailer.createTransport({
            host: host,
            port: port,
            secure: secure,
            family: 4,
            auth: {
                user: user,
                pass: pass,
            },
            connectionTimeout: 10000,
            greetingTimeout: 10000,
            socketTimeout: 10000,
        });

        this.transporter.verify((error) => {
            if (error) {
                console.error("Email configuration failed:", error.message);
            } else {
                console.log("Email server is ready");
            }
        });
    }

    async sendEmail({to, subject, html, text}) {
        try {
            const mailOptions = {
                from: process.env.MAIL_USER,
                to,
                subject,
                ...(html ? {html} : {text}),
            };

            console.log("Email send to: " + to);

            return await this.transporter.sendMail(mailOptions);
        } catch (error) {
            console.log("Email send failed:" + error.message);
            console.log(error);
            throw new AppError(`Could not send email to ${to}`, HttpStatusCode.InternalServerError
                , "EMAIL_DELIVERY_FAILED");
        }
    }
}

module.exports = new EmailService();

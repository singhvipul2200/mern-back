const nodemailer = require("nodemailer");

const mailSender = async (email, title, body) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: Number(process.env.MAIL_PORT || 587),
      secure: process.env.MAIL_SECURE === "true",
      family: 4,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    });

    return await transporter.sendMail({
      from: `"HireEdge" <${process.env.MAIL_USER}>`,
      to: email,
      subject: title,
      html: body,
    });
  } catch (error) {
    console.log("ERROR IN MAILSENDER.JS:-", error.message);
    throw error;
  }
};

module.exports = mailSender;

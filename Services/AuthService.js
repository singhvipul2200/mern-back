const StudentService = require('../Services/StudentService');
const OtpService = require('../Services/OtpService');
const JwtService = require('../Services/JwtService');
const SingUpResponse = require('../Response/SingupResponse');
const bcrypt = require('bcrypt');
const AppError = require('../errors/AppError');
const {HttpStatusCode} = require("axios");
const AuthResponse = require('../Response/AuthRes');
const getLocalDateTime = require('../Utils/localDateTime');
const TokenType = require('../Utils/TokenType');
const EmailService = require('../Services/EmailService');

class AuthService {
    async signup(name, email, password) {
        const hashedPass = await bcrypt.hash(password, 12);
        let student = await StudentService.findByEmail(email);

        if (student && student.active) {
            throw new AppError("Student already exists", HttpStatusCode.Conflict, "CONFLICT");
        }

        if (student) {
            student.name = name;
            student.password = hashedPass;
            student = await student.save();
        }

        student = student ?? await StudentService.save({
            name, email, password: hashedPass,
        });

        const otp = await OtpService.generateOtp(email);
        console.log("Otp: ", otp);
        await EmailService.sendEmail({
            to: email, subject: "Verify Otp",
            html: null, text: "Your Otp: " + otp
        });

        return new SingUpResponse(student);
    }

    async login(email, password) {
        const student = await StudentService.findByEmail(email);

        if (!student) {
            throw new AppError("User not registered", HttpStatusCode.NotFound, "NOT_REGISTERED");
        }

        if (!student.active) {
            throw new AppError("Please verify your email", HttpStatusCode.Forbidden, "INACTIVE");
        }

        if (student.locked) {
            throw new AppError("Your account is locked", HttpStatusCode.Locked, "LOCKED");
        }

        if (student.loginAllowedAt && student.loginAllowedAt.getTime() <= Date.now()) {
            student.loginAllowed = true;
            student.loginAllowedAt = null;
            student.failedPasswordAttempts = 0;
            await student.save();
        }

        if (!student.loginAllowed) {
            throw new AppError(
                `Too many failed attempts. Try again after ${getLocalDateTime(student.loginAllowedAt)}`,
                HttpStatusCode.Forbidden,
                "LOGIN_BLOCKED"
            );
        }

        const isMatch = await bcrypt.compare(password, student.password);

        if (!isMatch) {
            student.failedPasswordAttempts++;

            if (student.failedPasswordAttempts >= 10) {
                student.loginAllowed = false;
                student.loginAllowedAt = new Date(Date.now() + 60 * 60000);
            }

            await student.save();

            throw new AppError("Invalid password", HttpStatusCode.Forbidden, "INVALID_PASSWORD");
        }

        student.failedPasswordAttempts = 0;
        await student.save();

        const refreshToken = JwtService.generateRefreshToken(student._id);

        return {
            response: new AuthResponse(
                student,
                JwtService.generateAuthToken(student._id, student.email, "STUDENT"),
                "STUDENT"
            ), refreshToken
        }
    }

    async verifyOtp(email, otp) {
        const validated = await OtpService.validateOtp(email, otp);

        if (!validated) {
            throw new AppError("Otp verification failed", HttpStatusCode.Forbidden);
        }

        const student = await StudentService.findByEmail(email);
        student.active = true;

        return new AuthResponse(await student.save(), "Jwt Token");
    }

    async resendOtp(email) {
        console.log("test")
    }

    async forgetPassword(email) {

    }

    async refreshToken(token) {
        const payload = JwtService.verifyToken(token, TokenType.REFRESH);

        const student = await StudentService.findById(payload.id);

        if (!student) {
            throw new AppError("Could not found user with id", HttpStatusCode.NotFound, "USER_NOT_FOUND");
        }

        return {token: JwtService.generateAuthToken(student._id, student.email, "STUDENT")};
    }
}

module.exports = new AuthService();
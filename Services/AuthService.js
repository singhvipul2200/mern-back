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
const StudentAccount = require('../Models/StudentAccount');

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
        const user = await StudentService.findByEmail(email);

        if (!user) {
            throw new AppError("User not registered", HttpStatusCode.NotFound, "NOT_REGISTERED");
        }

        if (!user.active) {
            throw new AppError("Please verify your email", HttpStatusCode.Forbidden, "INACTIVE");
        }

        if (user.locked) {
            throw new AppError("Your account is locked", HttpStatusCode.Locked, "LOCKED");
        }

        if (user.loginAllowedAt && user.loginAllowedAt.getTime() <= Date.now()) {
            user.loginAllowed = true;
            user.loginAllowedAt = null;
            user.failedPasswordAttempts = 0;
            await user.save();
        }

        if (!user.loginAllowed) {
            throw new AppError(
                `Too many failed attempts. Try again after ${getLocalDateTime(user.loginAllowedAt)}`,
                HttpStatusCode.Forbidden,
                "LOGIN_BLOCKED"
            );
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            user.failedPasswordAttempts++;

            if (user.failedPasswordAttempts >= 10) {
                user.loginAllowed = false;
                user.loginAllowedAt = new Date(Date.now() + 60 * 60000);
            }

            await user.save();

            throw new AppError("Invalid password", HttpStatusCode.Forbidden, "INVALID_PASSWORD");
        }

        user.failedPasswordAttempts = 0;
        await user.save();

        const refreshToken = JwtService.generateRefreshToken(user._id);

        return {
            response: new AuthResponse(
                user,
                JwtService.generateAuthToken(user._id, user.email, user.role),
                user.role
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
        await StudentAccount.create({student});

        return new AuthResponse(await student.save(), JwtService.generateAuthToken(student._id, student.email,
            "STUDENT"), "STUDENT");
    }

    async resendOtp(email) {
        console.log("test")
    }

    async forgetPassword(email) {

    }

    async refreshToken(token) {
        const payload = JwtService.verifyToken(token, TokenType.REFRESH);

        const student = await StudentService.findById(payload.id);

        console.log("Student: ", student);

        if (!student) {
            throw new AppError("Could not found user with id", HttpStatusCode.NotFound, "USER_NOT_FOUND");
        }

        const refreshToken = JwtService.generateAuthToken(student._id, student.email, student.role);

        console.log(refreshToken);

        return {token: refreshToken};
    }
}

module.exports = new AuthService();
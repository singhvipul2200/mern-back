const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const OTPGenerator = require("otp-generator");
const Student = require("../Models/student.model");
const StudentDetails = require("../Models/studentDetails");
const OTP = require("../Models/OTP");
const OtpRateLimit = require("../Models/RatelimitOTP");
const AuthRes = require("../Response/AuthRes");
const SendOtpRes = require("../Response/SendOtpRes");
const {signupSchema, loginSchema, sendOtpSchema} = require("../Validations/auth.validation");
const {HttpStatusCode} = require("axios");
const JwtService = require("../Services/JwtService");

async function sendOtp(req, res) {
    try {
        const {email} = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required",
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (await Student.exists({email: normalizedEmail})) {
            return res.status(409).json({
                success: false,
                message: "User already exists. Please login.",
            });
        }

        const ipRequests = await OtpRateLimit.countDocuments({
            email: normalizedEmail,
        });

        if (ipRequests >= 10) {
            return res.status(429).json({
                success: false,
                message:
                    "Too many OTP requests from your network. Please try again later.",
            });
        }

        let otp = OTPGenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false,
        });

        console.log("Opt Generated: ", otp);

        while (await OTP.exists({otp})) {
            otp = OTPGenerator.generate(6, {
                upperCaseAlphabets: false,
                lowerCaseAlphabets: false,
                specialChars: false,
            });
        }

        await OTP.deleteMany({
            email: normalizedEmail,
        });

        await OTP.create({
            email: normalizedEmail,
            otp,
        });

        await OtpRateLimit.create({
            email: normalizedEmail,
        });

        return res.status(200).json(new SendOtpRes());
    } catch (error) {
        console.error("SEND OTP ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send OTP",
        });
    }
}

async function signUp(req, res) {
    const result = signupSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(HttpStatusCode.UnprocessableEntity)
            .send({errors: result.error.issues.map(err => err.message)});
    }

    try {
        const {fullName, email, password, otp} = result.data;

        if (await Student.exists({email})) {
            return res.status(400).json({success: false, message: "User already exists. Please login."});
        }

        const savedOtp = await OTP.findOne({email});

        if (!otp.length || savedOtp.otp !== otp) {
            return res.status(400).json({success: false, message: "Invalid OTP"});
        }

        const student = await Student.create({
            fullName, email, password: await bcrypt.hash(password, 10), accountType: "STUDENT"
        });

        student.details = await StudentDetails.create({
            student
        });

        const savedStudent = await student.save();

        const token = JwtService.generateAuthToken(savedStudent._id, savedStudent.email, savedStudent.accountType);
        const refreshToken = JwtService.generateRefreshToken(savedStudent._id);

        return res.cookie("token", refreshToken, {
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
        }).status(201).json(new AuthRes(savedStudent, token));
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
}

async function login(req, res) {
    try {
        const {email, password} = req.body;

        if (!email || !password) {
            return res.status(400).json({success: false, message: "Please provide email and password"});
        }

        const user = await Student.findOne({email}).populate("details");

        if (!user) {
            return res.status(401).json({success: false, message: "User is not registered"});
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({success: false, message: "Invalid password"});
        }

        const token = JwtService.generateAuthToken(user._id, user.email, user.accountType);
        const refreshToken = JwtService.generateRefreshToken(user._id);

        return res
            .cookie("token", refreshToken, {
                expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            })
            .status(200)
            .json(new AuthRes(user, token));
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
}

module.exports = {
    sendOtp,
    signUp,
    login,
}
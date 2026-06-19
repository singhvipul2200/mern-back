const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const OTPGenerator = require("otp-generator");
const StudentSignup = require("../Models/StudentSignup");
const StudentDetails = require("../Models/StudentDetails");
const OTP = require("../Models/OTP");
const mailSender = require("../Config/MailSender");
const {otpVerificationEmail} = require("../MailTemplates/OTPsender");
const OtpRateLimit = require("../Models/RatelimitOTP");
// ── Send OTP ──────────────────────────────────────────────
exports.sendOTP = async (req, res) => {
    try {
        const {email} = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required",
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const ip =
            req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
            req.socket.remoteAddress ||
            "unknown";

        const existingUser = await StudentSignup.findOne({
            email: normalizedEmail,
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists. Please login.",
            });
        }

        const latestOtp = await OTP.findOne({
            email: normalizedEmail,
        }).sort({createdAt: -1});

        if (latestOtp) {
            const cooldown = 5 * 60 * 1000;

            const elapsed =
                Date.now() - new Date(latestOtp.createdAt).getTime();

            if (elapsed < cooldown) {
                const remainingSeconds = Math.ceil(
                    (cooldown - elapsed) / 1000
                );

                return res.status(429).json({
                    success: false,
                    message: `OTP already sent. Try again in ${remainingSeconds} seconds.`,
                });
            }
        }

        const ipRequests = await OtpRateLimit.countDocuments({
            ip,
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

        while (await OTP.findOne({otp})) {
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
            ip,
        });

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully",
        });
    } catch (error) {
        console.error("SEND OTP ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send OTP",
        });
    }
};

// ── Sign Up ───────────────────────────────────────────────
exports.signUp = async (req, res) => {
    try {
        const {fullName, email, password, confirmPassword, accountType, otp} = req.body;

        if (password !== confirmPassword) {
            return res.status(400).json({success: false, message: "Passwords do not match"});
        }

        const existingUser = await StudentSignup.findOne({email});
        if (existingUser) {
            return res.status(400).json({success: false, message: "User already exists. Please login."});
        }

        const latestOTP = await OTP.find({email}).sort({createdAt: -1}).limit(1);
        if (!latestOTP.length || latestOTP[0].otp !== otp) {
            return res.status(400).json({success: false, message: "Invalid OTP"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await StudentSignup.create({
            fullName, email, password: hashedPassword, accountType,
        });

        student.additionalDetails = await StudentDetails.create({
            student
        });

        await student.save();

        const obj = student.toObject();
        // delete obj.additionalDetails;
        delete obj.password;
        delete obj.__v;
        obj.additionalDetails = null;

        return res.status(201).json({success: true, message: "Student registered successfully", obj});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
};

// ── Login ─────────────────────────────────────────────────
exports.login = async (req, res) => {
    try {
        const {email, password} = req.body;

        if (!email || !password) {
            return res.status(400).json({success: false, message: "Please provide email and password"});
        }

        const user = await StudentSignup.findOne({email}).populate("additionalDetails");
        if (!user) {
            return res.status(401).json({success: false, message: "User is not registered"});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({success: false, message: "Invalid password"});
        }

        const token = jwt.sign(
            {id: user._id, email: user.email, accountType: user.accountType, profileId: user.additionalDetails?._id},
            process.env.JWT_SECRET,
            {expiresIn: "7d"}
        );

        const userData = user.toObject();
        delete userData.password;

        return res
            .cookie("token", token, {
                expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            })
            .status(200)
            .json({success: true, message: "Login successful", token, user: userData});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
};
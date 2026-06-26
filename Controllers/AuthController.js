const AuthService = require('../Services/AuthService');
const AppError = require('../errors/AppError');
const {HttpStatusCode} = require("axios");

class AuthController {
    async signup(req, res) {
        const {name, email, password} = req.body;

        return res.status(201).send(await AuthService.signup(name, email, password));
    }

    async login(req, res) {
        const {email, password} = req.body;

        const {response, refreshToken} = await AuthService.login(email, password);

        const isProduction = process.env.NODE_ENV === "production";

        return res
            .status(200)
            .cookie("refreshToken", refreshToken, {
                httpOnly: true,
                secure: isProduction,
                sameSite: isProduction ? "none" : "lax",
                maxAge: 7 * 24 * 60 * 60 * 1000,
            }).send(response);
    }

    async verify(req, res) {
        const {email, otp} = req.body;

        return res.status(200).send(await AuthService.verifyOtp(email, otp));
    }

    async refreshToken(req, res) {
        const token = req.cookies?.refreshToken;

        if (!token) {
            throw new AppError(
                "Refresh token cookie is missing",
                HttpStatusCode.BadRequest,
                "MISSING_COOKIE"
            );
        }

        const response = await AuthService.refreshToken(token);

        return res.status(200).send(response);
    }
}

module.exports = new AuthController();
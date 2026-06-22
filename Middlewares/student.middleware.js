const StudentRepository = require("../repositories/StudentRepository");
const AppError = require("../errors/AppError");
const {HttpStatusCode} = require("axios");
const JwtService = require("../Services/JwtService");
const TokenType = require("../Utils/TokenType");

async function studentMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        throw new AppError("Jwt token is missing", HttpStatusCode.Unauthorized, "TOKEN_MISSING");
    }

    const token = authHeader.substring(7);

    const payload = JwtService.verifyToken(token, TokenType.AUTH);

    const student = await StudentRepository.findById(payload.id);

    if (!student) {
        throw new AppError("User not found", HttpStatusCode.Unauthorized, "USER_NOT_FOUND");
    }

    req.student = student;

    next();
}

module.exports = studentMiddleware;

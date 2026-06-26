const jwt = require("jsonwebtoken");
const {HttpStatusCode} = require("axios");
const AppError = require("../errors/AppError");
const TokenType = require("../Utils/TokenType");

const secret = process.env.JWT_SECRET;

class JwtService {
    generateAuthToken(id, email, role) {
        return jwt.sign({
            id, email, role, type: TokenType.AUTH,
        }, secret, {expiresIn: "15m"});
    }

    generateRefreshToken(id) {
        return jwt.sign(
            {id, type: TokenType.REFRESH},
            secret,
            {expiresIn: "7d"}
        );
    }

    verifyToken(token, type) {
        try {
            const payload = jwt.verify(token, secret);

            if (payload?.type !== type) {
                throw new AppError("Token is not allowed here", HttpStatusCode.Forbidden, "INVALID_TYPE");
            }

            return payload;
        } catch (err) {
            if (err instanceof jwt.TokenExpiredError) {
                throw new AppError("Token expired", HttpStatusCode.Unauthorized, "EXPIRED_TOKEN");
            }

            if (err instanceof AppError) {
                throw err;
            }

            throw new AppError("Invalid Token", HttpStatusCode.Unauthorized, "INVALID_TOKEN");
        }
    }
}

module.exports = new JwtService();
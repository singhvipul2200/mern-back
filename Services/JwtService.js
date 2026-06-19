const jwt = require("jsonwebtoken");

const secret = process.env.JWT_SECRET;

const type = {AUTH: "AUTH", REFRESH: "REFRESH", RESET_PASSWORD: "RESET_PASSWORD"};

class JwtService {
    generateAuthToken(id, email, role) {
        return jwt.sign({
            id, email, role, type: type.AUTH,
        }, secret, {expiresIn: "15m"});
    }

    generateRefreshToken(id) {
        return jwt.sign(
            {id, type: type.REFRESH},
            secret,
            {expiresIn: "7d"}
        );
    }
}

module.exports = new JwtService();
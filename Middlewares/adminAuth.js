const AdminUserRepository = require("../Repositories/AdminUserRepository");
const AppError = require("../errors/AppError");
const {HttpStatusCode} = require("axios");
const JwtService = require("../Services/JwtService");
const TokenType = require("../Utils/TokenType");
const UserRepository = require("../Repositories/UserRepository");

async function isAuthenticated(req, res, next) {

    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        throw new AppError(
            "Jwt token is missing",
            HttpStatusCode.Unauthorized,
            "TOKEN_MISSING"
        );
    }

    const token = authHeader.substring(7);

    const payload = JwtService.verifyToken(
        token,
        TokenType.AUTH
    );

    const adminUser = await UserRepository.findById(payload.id);

    if (!adminUser) {
        throw new AppError(
            "Admin account no longer exists",
            HttpStatusCode.Unauthorized,
            "ADMIN_NOT_FOUND"
        );
    }

    if (adminUser.locked){
        throw new AppError(
            "Your account is locked",
            HttpStatusCode.Locked,
            "LOCKED"
        );
    }

    if (!["SUPER_ADMIN", "SUB_ADMIN", "SUPPORT_EXECUTIVE", "HR_RECRUITER"].includes(adminUser.role)) {
        throw new AppError(
            "You are not authorized as an admin",
            HttpStatusCode.Forbidden,
            "ADMIN_ACCESS_DENIED"
        );
    }

    if (adminUser.status === "Inactive") {
        throw new AppError(
            "Admin account is deactivated",
            HttpStatusCode.Forbidden,
            "ACCOUNT_INACTIVE"
        );
    }

    req.user = {
        id: adminUser._id,
        email: adminUser.email,
        role: adminUser.role,
        fullName: adminUser.fullName,
    };

    next();

}

module.exports = {
    isAuthenticated,
};

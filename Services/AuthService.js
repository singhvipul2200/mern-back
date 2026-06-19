const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const AdminUserRepository = require("../Repositories/AdminUserRepository");
const SubAdminRepository = require("../Repositories/SubAdminRepository");

class AuthService {
    generateTokens(adminUser) {
        const accessToken = jwt.sign(
            {
                id: adminUser._id,
                email: adminUser.email,
                role: adminUser.role,
                fullName: adminUser.fullName,
            },
            process.env.JWT_SECRET,
            {expiresIn: "1h"}
        );

        const refreshToken = jwt.sign(
            {id: adminUser._id},
            process.env.JWT_REFRESH_SECRET,
            {expiresIn: "7d"}
        );

        return {accessToken, refreshToken};
    }

    async login({email, password}) {
        const adminUser = await AdminUserRepository.findByEmail(email);
        if (!adminUser) {
            throw new Error("Invalid email or password");
        }

        if (adminUser.status === "Inactive") {
            throw new Error("Account is inactive. Please contact system administrator.");
        }

        // If sub-admin, check validity expiry
        if (adminUser.role === "SUB_ADMIN") {
            const subAdminDetail = await SubAdminRepository.findByAdminUserId(adminUser._id);
            if (subAdminDetail && subAdminDetail.expiryDate < new Date()) {
                throw new Error("Sub-admin account has expired");
            }
        }

        const isMatch = await adminUser.comparePassword(password);
        if (!isMatch) {
            throw new Error("Invalid email or password");
        }

        const tokens = this.generateTokens(adminUser);

        // Save refresh token to db
        adminUser.refreshToken = tokens.refreshToken;
        adminUser.lastLogin = new Date();
        await adminUser.save();

        const userData = adminUser.toObject();
        delete userData.password;
        delete userData.refreshToken;

        return {user: userData, ...tokens};
    }

    async logout(adminUserId) {
        await AdminUserRepository.update(adminUserId, {refreshToken: null});
    }

    async refresh(refreshToken) {
        try {
            const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
            const adminUser = await AdminUserRepository.findById(decoded.id);

            if (!adminUser || adminUser.refreshToken !== refreshToken) {
                throw new Error("Invalid refresh token");
            }

            if (adminUser.status === "Inactive") {
                throw new Error("Account is inactive");
            }

            // Check subadmin expiry
            if (adminUser.role === "SUB_ADMIN") {
                const subAdminDetail = await SubAdminRepository.findByAdminUserId(adminUser._id);
                if (subAdminDetail && subAdminDetail.expiryDate < new Date()) {
                    throw new Error("Sub-admin account has expired");
                }
            }

            const tokens = this.generateTokens(adminUser);
            adminUser.refreshToken = tokens.refreshToken;
            await adminUser.save();

            return tokens;
        } catch (error) {
            throw new Error(error.message || "Session expired, please login again");
        }
    }

    async changePassword(adminUserId, {oldPassword, newPassword}) {
        const adminUser = await AdminUserRepository.findById(adminUserId);
        if (!adminUser) {
            throw new Error("Admin user not found");
        }

        const isMatch = await adminUser.comparePassword(oldPassword);
        if (!isMatch) {
            throw new Error("Invalid current password");
        }

        // Direct password update triggers pre('save') hash hook
        adminUser.password = newPassword;
        await adminUser.save();
    }

    async getSessionInfo(adminUserId) {
        const adminUser = await AdminUserRepository.findById(adminUserId);
        if (!adminUser) {
            throw new Error("Admin user not found");
        }
        return adminUser;
    }
}

module.exports = new AuthService();

const AuthService = require("../Services/AuthService");
const AuditLogService = require("../Services/AuditLogService");

class AuthController {
 
    async login(req, res, next) {
        try {
            const {email, password} = req.body;

            const result = await AuthService.login({email, password});

            res.cookie("adminRefreshToken", result.refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });

            return res.status(200).json({
                success: true,
                message: "Login successful",
                data: {
                    user: result.user,
                    accessToken: result.accessToken,
                },
            });
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: error.message || "Login failed",
            });
        }
    }


    async logout(req, res, next) {
        try {
            if (req.user) {
                const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

                await AuthService.logout(req.user.id);

                // Log Logout Activity
                await AuditLogService.log({
                    actorId: req.user.id,
                    actorEmail: req.user.email,
                    action: "ADMIN_LOGOUT",
                    module: "Authentication",
                    targetId: req.user.id,
                    details: {email: req.user.email},
                    ipAddress,
                });
            }

            res.clearCookie("adminRefreshToken");

            return res.status(200).json({
                success: true,
                message: "Logout successful",
                data: {},
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message || "Logout failed",
            });
        }
    }

    async refresh(req, res, next) {
        try {
            const refreshToken = req.cookies.adminRefreshToken || req.body.refreshToken;
            if (!refreshToken) {
                return res.status(400).json({
                    success: false,
                    message: "Refresh token is missing",
                });
            }

            const result = await AuthService.refresh(refreshToken);

            // Reset cookie
            res.cookie("adminRefreshToken", result.refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });

            return res.status(200).json({
                success: true,
                message: "Session token refreshed",
                data: {
                    accessToken: result.accessToken,
                },
            });
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: error.message || "Session expired",
            });
        }
    }

    async changePassword(req, res, next) {
        try {
            const {oldPassword, newPassword} = req.body;
            const ipAddress = req.ip || req.headers["x-forwarded-for"] || "";

            await AuthService.changePassword(req.user.id, {oldPassword, newPassword});

            // Log Password Change
            await AuditLogService.log({
                actorId: req.user.id,
                actorEmail: req.user.email,
                action: "CHANGE_PASSWORD",
                module: "Authentication",
                targetId: req.user.id,
                details: {email: req.user.email},
                ipAddress,
            });

            return res.status(200).json({
                success: true,
                message: "Password changed successfully",
                data: {},
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message || "Failed to change password",
            });
        }
    }

    async getCurrentUser(req, res, next) {
        return res.status(200).json({
            success: true,
            message: "Current admin retrieved successfully",
            data: {
                user: req.user,
            },
        });
    }

    async getSessions(req, res, next) {
        try {
            const user = await AuthService.getSessionInfo(req.user.id);
            return res.status(200).json({
                success: true,
                message: "Admin session information retrieved successfully",
                data: {
                    sessions: [
                        {
                            userId: user._id,
                            email: user.email,
                            role: user.role,
                            lastLogin: user.lastLogin,
                            hasActiveRefreshToken: Boolean(user.refreshToken),
                        },
                    ],
                },
            });
        } catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message || "Session information not found",
            });
        }
    }

    async revokeSessions(req, res, next) {
        try {
            await AuthService.logout(req.user.id);
            res.clearCookie("adminRefreshToken");
            return res.status(200).json({
                success: true,
                message: "Admin sessions revoked successfully",
                data: {},
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message || "Failed to revoke sessions",
            });
        }
    }
}

module.exports = new AuthController();

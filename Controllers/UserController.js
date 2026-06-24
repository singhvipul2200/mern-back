const UserService = require("../Services/UserService");

class UserController {

    async createUser(req, res) {
        try {

            const user =
                await UserService.createUser(req.body);

            return res.status(201).json({
                success: true,
                message: "User created successfully",
                data: { user },
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }

    async getUsers(req, res) {

        const users =
            await UserService.getUsers();

        return res.status(200).json({
            success: true,
            data: { users },
        });
    }
}

module.exports = new UserController();
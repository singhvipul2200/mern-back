const bcrypt = require("bcryptjs");
const UserRepository = require("../Repositories/UserRepository");

class UserService {
    async createUser(data) {

        const existingUser =
            await UserRepository.findByEmail(data.email);

        if (existingUser) {
            throw new Error("Email already exists");
        }

        data.password =
            await bcrypt.hash(data.password, 10);

        return UserRepository.create(data);
    }

    async getUsers() {
        return UserRepository.findAll();
    }

    async getUserById(id) {
        return UserRepository.findById(id);
    }

    async deleteUser(id) {
        return UserRepository.delete(id);
    }
}

module.exports = new UserService();
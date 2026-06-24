const bcrypt = require("bcrypt");
const UserRepository = require("../Repositories/UserRepository");
const StudentService = require("../Services/StudentService");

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

    async getDashboardData(admin) {
        return await StudentService.getAllStudents();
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
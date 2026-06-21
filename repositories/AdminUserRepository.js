const AdminUser = require("../models/AdminUser");

class AdminUserRepository {
    async findByEmail(email) {
        return await AdminUser.findOne({email});
    }

    async findById(id) {
        return await AdminUser.findById(id);
    }

    async create(adminUserData) {
        return await AdminUser.create(adminUserData);
    }

    async update(id, updateData) {
        return await AdminUser.findByIdAndUpdate(id, updateData, {new: true});
    }

    async findByRefreshToken(refreshToken) {
        return await AdminUser.findOne({refreshToken});
    }
}

module.exports = new AdminUserRepository();

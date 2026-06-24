const User = require("../Models/User");

class UserRepository {
    async create(data) {
        return await User.create(data);
    }

    async findById(id) {
        return await User.findById(id);
    }

    async findByEmail(email) {
        return await User.findOne({email});
    }

    async findAll() {
        return await User.find();
    }

    async update(id, data) {
        return await User.findByIdAndUpdate(
            id,
            data,
            {new: true}
        );
    }

    async existsByEmail(email) {
        return await User.exists({email});
    }

    async delete(id) {
        return await User.findByIdAndDelete(id);
    }

    async find(options) {
        return await User.find(options);
    }
}

module.exports = new UserRepository();
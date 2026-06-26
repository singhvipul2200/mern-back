const AdminUser = require("../Models/AdminUser");
const SubAdminDetail = require("../Models/SubAdmin");

class SubAdminRepository {

    async findAll() {
        return await SubAdminDetail.find()
            .populate("adminUser")
            .populate("createdBy", "fullName email");
    }

    async findById(id) {
        return await SubAdminDetail.findById(id)
            .populate("adminUser")
            .populate("createdBy", "fullName email");
    }

    async findByAdminUserId(adminUserId) {
        return await SubAdminDetail.findOne({ adminUser: adminUserId })
            .populate("adminUser")
            .populate("createdBy", "fullName email");
    }

    async create(data) {
        return await SubAdminDetail.create(data);
    }

    async update(id, data) {
        return await SubAdminDetail.findByIdAndUpdate(id, data, { new: true })
            .populate("adminUser")
            .populate("createdBy", "fullName email");
    }

    async delete(id) {
        const detail = await SubAdminDetail.findById(id);

        if (!detail) return null;

        // Cascade delete the linked AdminUser credentials
        await AdminUser.findByIdAndDelete(detail.adminUser);

        return await SubAdminDetail.findByIdAndDelete(id);
    }
}

module.exports = new SubAdminRepository();

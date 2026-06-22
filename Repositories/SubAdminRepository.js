const SubAdminDetail = require("../Models/SubAdmin");
const AdminUser = require("../Models/AdminUser");

class SubAdminRepository {
    async findAll(filter = {}, populate = true) {
        let query = SubAdminDetail.find(filter);
        if (populate) {
            query = query.populate("adminUser").populate("createdBy", "fullName email");
        }
        return await query;
    }

    async findById(id, populate = true) {
        let query = SubAdminDetail.findById(id);
        if (populate) {
            query = query.populate("adminUser").populate("createdBy", "fullName email");
        }
        return await query;
    }

    async findByAdminUserId(adminUserId, populate = true) {
        let query = SubAdminDetail.findOne({adminUser: adminUserId});
        if (populate) {
            query = query.populate("adminUser").populate("createdBy", "fullName email");
        }
        return await query;
    }

    async create(subAdminData) {
        return await SubAdminDetail.create(subAdminData);
    }

    async update(id, updateData) {
        return await SubAdminDetail.findByIdAndUpdate(id, updateData, {new: true})
            .populate("adminUser")
            .populate("createdBy", "fullName email");
    }

    async delete(id) {
        const detail = await SubAdminDetail.findById(id);
        if (detail) {
            await AdminUser.findByIdAndDelete(detail.adminUser);
            return await SubAdminDetail.findByIdAndDelete(id);
        }
        return null;
    }
}

module.exports = new SubAdminRepository();

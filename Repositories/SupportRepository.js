const SupportDetail = require("../Models/SupportDetail");
const AdminUser = require("../Models/AdminUser");

class SupportRepository {
    async findAll(filter = {}, populate = true) {
        let query = SupportDetail.find(filter);
        if (populate) {
            query = query.populate("adminUser").populate("createdBy", "fullName email");
        }
        return await query;
    }

    async findById(id, populate = true) {
        let query = SupportDetail.findById(id);
        if (populate) {
            query = query.populate("adminUser").populate("createdBy", "fullName email");
        }
        return await query;
    }

    async findByAdminUserId(adminUserId, populate = true) {
        let query = SupportDetail.findOne({adminUser: adminUserId});
        if (populate) {
            query = query.populate("adminUser").populate("createdBy", "fullName email");
        }
        return await query;
    }

    async create(supportData) {
        return await SupportDetail.create(supportData);
    }

    async update(id, updateData) {
        return await SupportDetail.findByIdAndUpdate(id, updateData, {new: true})
            .populate("adminUser")
            .populate("createdBy", "fullName email");
    }

    async delete(id) {
        const detail = await SupportDetail.findById(id);
        if (detail) {
            await AdminUser.findByIdAndDelete(detail.adminUser);
            return await SupportDetail.findByIdAndDelete(id);
        }
        return null;
    }
}

module.exports = new SupportRepository();

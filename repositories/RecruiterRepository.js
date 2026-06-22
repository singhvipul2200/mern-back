const RecruiterDetail = require("../models/RecruiterDetail");
const AdminUser = require("../models/AdminUser");

class RecruiterRepository {
    async findAll(filter = {}, populate = true) {
        let query = RecruiterDetail.find(filter);
        if (populate) {
            query = query.populate("adminUser").populate("createdBy", "fullName email");
        }
        return await query;
    }

    async findById(id, populate = true) {
        let query = RecruiterDetail.findById(id);
        if (populate) {
            query = query.populate("adminUser").populate("createdBy", "fullName email");
        }
        return await query;
    }

    async findByAdminUserId(adminUserId, populate = true) {
        let query = RecruiterDetail.findOne({adminUser: adminUserId});
        if (populate) {
            query = query.populate("adminUser").populate("createdBy", "fullName email");
        }
        return await query;
    }

    async create(recruiterData) {
        return await RecruiterDetail.create(recruiterData);
    }

    async update(id, updateData) {
        return await RecruiterDetail.findByIdAndUpdate(id, updateData, {new: true})
            .populate("adminUser")
            .populate("createdBy", "fullName email");
    }

    async delete(id) {
        const detail = await RecruiterDetail.findById(id);
        if (detail) {
            await AdminUser.findByIdAndDelete(detail.adminUser);
            return await RecruiterDetail.findByIdAndDelete(id);
        }
        return null;
    }
}

module.exports = new RecruiterRepository();

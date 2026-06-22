const Job = require("../Models/Job");

class JobRepository {
    async findAndCountAll({page = 1, limit = 10, search = "", status = ""}) {
        const skip = (page - 1) * limit;

        const filter = {isDeleted: {$ne: true}};
        if (status) {
            filter.status = status;
        }
        if (search) {
            filter.$or = [
                {jobTitle: {$regex: search, $options: "i"}},
                {department: {$regex: search, $options: "i"}},
                {location: {$regex: search, $options: "i"}}
            ];
        }

        const [jobs, total] = await Promise.all([
            Job.find(filter)
                .populate("postedBy", "fullName email")
                .sort({createdAt: -1})
                .skip(skip)
                .limit(Number(limit)),
            Job.countDocuments(filter)
        ]);

        return {jobs, total};
    }

    async findById(id) {
        return await Job.findById(id).populate("postedBy", "fullName email");
    }

    async create(jobData) {
        return await Job.create(jobData);
    }

    async update(id, updateData) {
        return await Job.findByIdAndUpdate(id, updateData, {new: true}).populate("postedBy", "fullName email");
    }

    async softDelete(id) {
        return await Job.findByIdAndUpdate(id, {isDeleted: true}, {new: true});
    }

    async incrementApplicationCount(id) {
        return await Job.findByIdAndUpdate(id, {$inc: {applicationCount: 1}}, {new: true});
    }
}

module.exports = new JobRepository();

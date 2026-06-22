const StudentDetails = require("../models/studentDetails");
const StudentSignup = require("../models/student.model");
const CandidateReview = require("../models/CandidateReview");

class CandidateRepository {
    async findAndCountAll({page = 1, limit = 10, search = "", status = "", sortBy = "createdAt", sortOrder = "desc"}) {
        const skip = (page - 1) * limit;

        // We first search StudentSignup users by name/email if a search term is present
        let studentIds = [];
        if (search) {
            const users = await StudentSignup.find({
                $or: [
                    {fullName: {$regex: search, $options: "i"}},
                    {email: {$regex: search, $options: "i"}}
                ]
            }).select("_id");
            studentIds = users.map(u => u._id);
        }

        // Build query filter
        const filter = {};
        if (status) {
            filter.applicationStatus = status;
        }
        if (search) {
            filter.$or = [
                {student: {$in: studentIds}},
                {mobileNumber: {$regex: search, $options: "i"}}
            ];
        }

        // Sort definition
        const sort = {};
        sort[sortBy] = sortOrder === "desc" ? -1 : 1;

        const [candidates, total] = await Promise.all([
            StudentDetails.find(filter)
                .populate("student", "fullName email accountType")
                .sort(sort)
                .skip(skip)
                .limit(Number(limit)),
            StudentDetails.countDocuments(filter)
        ]);

        return {candidates, total};
    }

    async findById(id) {
        return await StudentDetails.findById(id).populate("student", "fullName email accountType");
    }

    async findByStudentId(studentId) {
        return await StudentDetails.findOne({student: studentId}).populate("student", "fullName email accountType");
    }

    async updateStatus(id, status, comment, extraFields = {}) {
        return await StudentDetails.findByIdAndUpdate(
            id,
            {
                applicationStatus: status,
                recruiterComment: comment,
                ...extraFields
            },
            {new: true}
        ).populate("student", "fullName email accountType");
    }

    async createReviewLog(logData) {
        return await CandidateReview.create(logData);
    }

    async getReviewLogs(candidateId) {
        return await CandidateReview.find({candidate: candidateId})
            .populate("reviewedBy", "fullName email")
            .sort({createdAt: -1});
    }
}

module.exports = new CandidateRepository();

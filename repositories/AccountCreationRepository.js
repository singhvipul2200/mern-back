const StudentSignup = require("../models/student.model");
const StudentDetails = require("../models/studentDetails");

const deriveAccountCreationStatus = (profile) => {
    if (!profile || !profile.profileCompleted) return "Draft";
    if (profile.applicationStatus === "Pending") return "Submitted";
    return profile.applicationStatus;
};

class AccountCreationRepository {
    async findAndCountAll({page = 1, limit = 10, search = "", status = "", sortBy = "createdAt", sortOrder = "desc"}) {
        const skip = (Number(page) - 1) * Number(limit);
        const userFilter = {accountType: "Student"};

        if (search) {
            userFilter.$or = [
                {fullName: {$regex: search, $options: "i"}},
                {email: {$regex: search, $options: "i"}},
            ];
        }

        const sort = {};
        sort[sortBy] = sortOrder === "asc" ? 1 : -1;

        const students = await StudentSignup.find(userFilter)
            .sort(sort)
            .populate("additionalDetails")
            .lean();

        const filtered = students
            .map((student) => ({
                ...student,
                accountCreationStatus: deriveAccountCreationStatus(student.additionalDetails),
            }))
            .filter((student) => !status || student.accountCreationStatus === status);

        return {
            accounts: filtered.slice(skip, skip + Number(limit)),
            total: filtered.length,
        };
    }

    async findById(id) {
        const student = await StudentSignup.findById(id).populate("additionalDetails").lean();
        if (!student) return null;
        return {
            ...student,
            accountCreationStatus: deriveAccountCreationStatus(student.additionalDetails),
        };
    }

    async getStats() {
        const [totalUsers, profiles] = await Promise.all([
            StudentSignup.countDocuments({accountType: "Student"}),
            StudentDetails.find({}).select("profileCompleted applicationStatus").lean(),
        ]);

        const stats = {
            total: totalUsers,
            draft: Math.max(totalUsers - profiles.length, 0),
            submitted: 0,
            underReview: 0,
            approved: 0,
            rejected: 0,
        };

        profiles.forEach((profile) => {
            const status = deriveAccountCreationStatus(profile);
            if (status === "Draft") stats.draft += 1;
            if (status === "Submitted") stats.submitted += 1;
            if (status === "Under Review") stats.underReview += 1;
            if (status === "Approved") stats.approved += 1;
            if (status === "Rejected") stats.rejected += 1;
        });

        return stats;
    }
}

module.exports = {
    AccountCreationRepository: new AccountCreationRepository(),
    deriveAccountCreationStatus,
};

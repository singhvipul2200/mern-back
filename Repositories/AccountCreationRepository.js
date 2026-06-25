const StudentSignup = require("../Models/student.model");
const StudentDetails = require("../Models/studentDetails");
const User = require("../Models/User");
const StudentAccount = require("../Models/StudentAccount");

const deriveAccountCreationStatus = (profile) => {
    if (!profile || !profile.profileCompleted) return "Draft";
    if (profile.applicationStatus === "Pending") return "Submitted";
    return profile.applicationStatus;
};

class AccountCreationRepository {
    async findAndCountAll({
                              page = 1,
                              limit = 10,
                              search = "",
                              status = "PENDING_REVIEW",
                              sortBy = "createdAt",
                              sortOrder = "desc"
                          }) {
        const skip = (Number(page) - 1) * Number(limit);
        const sort = {[sortBy]: sortOrder === "asc" ? 1 : -1};

        // Build search filter on User (only STUDENTs)
        const userFilter = {role: "STUDENT"};
        if (search) {
            userFilter.$or = [
                {name: {$regex: search, $options: "i"}},
                {email: {$regex: search, $options: "i"}},
            ];
        }

        // Fetch matching students from User
        const users = await User.find(userFilter).sort(sort).lean();

        const userIds = users.map((u) => u._id);

        // Fetch their StudentAccount records in one query
        const accounts = await StudentAccount.find({student: {$in: userIds}}).lean();

        // Map userId → account for O(1) lookup
        const accountMap = new Map(accounts.map((a) => [a.student.toString(), a]));

        // Merge user + account data
        let merged = users.map((user) => {
            const account = accountMap.get(user._id.toString()) || null;
            return {
                ...user,
                account,
                applicationStatus: account?.applicationStatus ?? null,
                profileCompleted: account?.profileCompleted ?? false,
                subscription: account?.subscription ?? null,
            };
        });

        // Filter by applicationStatus if provided
        if (status) {
            merged = merged.filter((s) => s.applicationStatus === status);
        }

        return {
            accounts: merged.slice(skip, skip + Number(limit)),
            total: merged.length,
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

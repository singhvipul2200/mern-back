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
                              status = "",
                              sortBy = "createdAt",
                              sortOrder = "desc",
                              paymentStatus = "",
                              dateFrom = "",
                              dateTo = "",
                          }) {
        const skip = (Number(page) - 1) * Number(limit);
        const sort = {[sortBy]: sortOrder === "asc" ? 1 : -1};
        const now = new Date();

        // ── User filter ───────────────────────────────────────────────
        const userFilter = {role: "STUDENT"};
        if (search) {
            userFilter.$or = [
                {name: {$regex: search, $options: "i"}},
                {email: {$regex: search, $options: "i"}},
                {mobileNumber: {$regex: search, $options: "i"}},
            ];
        }
        if (dateFrom || dateTo) {
            userFilter.createdAt = {};
            if (dateFrom) userFilter.createdAt.$gte = new Date(dateFrom);
            if (dateTo) userFilter.createdAt.$lte = new Date(dateTo);
        }

        const users = await User.find(userFilter).sort(sort).lean();
        const userIds = users.map((u) => u._id);

        // Fetch all StudentAccounts for matched users in one query
        const accounts = await StudentAccount.find({student: {$in: userIds}}).lean();
        const accountMap = new Map(accounts.map((a) => [a.student.toString(), a]));

        // ── Merge + derive fields ─────────────────────────────────────
        let merged = users.map((user) => {
            const account = accountMap.get(user._id.toString()) || null;
            const sub = account?.subscription ?? null;

            // Payment
            const paymentComplete = sub?.status === "ACTIVE";
            const paymentPending = sub === null;

            // Expiry
            const isExpired = sub?.endDate ? new Date(sub.endDate) < now : false;
            const daysUntilExpiry = sub?.endDate
                ? Math.ceil((new Date(sub.endDate) - now) / (1000 * 60 * 60 * 24))
                : null;

            // Completion % — 3 equal steps, each worth 33/34%
            // Step 1: account exists + applicationStatus is ACTIVE
            // Step 2: profileCompleted is true (student details filled)
            // Step 3: subscription is ACTIVE (payment done)
            let completionPct = 0;
            if (account) {
                const steps = [
                    account.applicationStatus === "ACTIVE",
                    account.profileCompleted === true,
                    paymentComplete,
                ];
                completionPct = Math.round((steps.filter(Boolean).length / steps.length) * 100);
            }

            return {
                _id: user._id,
                name: user.name,
                email: user.email,
                mobileNumber: user.mobileNumber ?? null,
                active: user.active,
                lastLogin: user.lastLogin ?? null,
                createdAt: user.createdAt,

                // Account
                applicationStatus: account?.applicationStatus ?? null,
                profileCompleted: account?.profileCompleted ?? false,
                recruiterComment: account?.recruiterComment ?? null,

                // Subscription
                paymentComplete,
                paymentPending,
                subscription: sub ? {
                    status: sub.status,
                    startDate: sub.startDate,
                    endDate: sub.endDate,
                    lastPaymentAmount: sub.lastPaymentAmount,
                    razorpayOrderId: sub.razorpayOrderId,
                    razorpayPaymentId: sub.razorpayPaymentId,
                } : null,

                // Derived
                isExpired,
                daysUntilExpiry,   // negative = already expired
                completionPct,     // 0 | 33 | 67 | 100
            };
        });

        // ── Post-merge filters ────────────────────────────────────────
        if (status) {
            merged = merged.filter((s) => s.applicationStatus === status);
        }
        if (paymentStatus === "COMPLETE") {
            merged = merged.filter((s) => s.paymentComplete);
        }
        if (paymentStatus === "PENDING") {
            merged = merged.filter((s) => s.paymentPending);
        }

        // ── Card stats ────────────────────────────────────────────────
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const startLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        const endLastMonth = new Date(today.getFullYear(), today.getMonth(), 0);

        const [
            totalAccounts,
            accountsToday,
            accountsYesterday,
            lastMonthAccounts,
            incompleteProfiles,
            lastMonthIncomplete,
            paymentCompleteCount,
            lastMonthPaymentComplete,
        ] = await Promise.all([
            User.countDocuments({role: "STUDENT"}),
            User.countDocuments({role: "STUDENT", createdAt: {$gte: today}}),
            User.countDocuments({role: "STUDENT", createdAt: {$gte: yesterday, $lt: today}}),
            User.countDocuments({role: "STUDENT", createdAt: {$gte: startLastMonth, $lte: endLastMonth}}),
            StudentAccount.countDocuments({profileCompleted: false}),
            StudentAccount.countDocuments({
                profileCompleted: false,
                updatedAt: {$gte: startLastMonth, $lte: endLastMonth}
            }),
            StudentAccount.countDocuments({"subscription.status": "ACTIVE"}),
            StudentAccount.countDocuments({
                "subscription.status": "ACTIVE",
                updatedAt: {$gte: startLastMonth, $lte: endLastMonth}
            }),
        ]);

        const pctChange = (curr, prev) =>
            prev === 0 ? null : +((((curr - prev) / prev) * 100).toFixed(1));

        return {
            cardStats: {
                totalAccounts,
                totalAccountsVsLastMonth: pctChange(totalAccounts, lastMonthAccounts),
                accountsToday,
                accountsTodayVsYesterday: pctChange(accountsToday, accountsYesterday),
                incompleteProfiles,
                incompleteProfilesVsLastMonth: pctChange(incompleteProfiles, lastMonthIncomplete),
                paymentComplete: paymentCompleteCount,
                paymentCompleteVsLastMonth: pctChange(paymentCompleteCount, lastMonthPaymentComplete),
            },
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

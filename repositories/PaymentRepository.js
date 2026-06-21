const Payment = require("../models/Payment");
const StudentSignup = require("../models/student.model");

class PaymentRepository {
    async findAndCountAll({page = 1, limit = 10, search = "", status = ""}) {
        const skip = (page - 1) * limit;

        // Search by student details if needed
        let studentIds = [];
        if (search && !search.startsWith("TXN")) {
            const users = await StudentSignup.find({
                $or: [
                    {fullName: {$regex: search, $options: "i"}},
                    {email: {$regex: search, $options: "i"}}
                ]
            }).select("_id");
            studentIds = users.map(u => u._id);
        }

        const filter = {};
        if (status) {
            filter.paymentStatus = status;
        }
        if (search) {
            if (search.startsWith("TXN") || search.match(/^[a-zA-Z0-9]+$/)) {
                filter.$or = [
                    {transactionId: {$regex: search, $options: "i"}},
                    {candidate: {$in: studentIds}}
                ];
            } else {
                filter.candidate = {$in: studentIds};
            }
        }

        const [payments, total] = await Promise.all([
            Payment.find(filter)
                .populate("candidate", "fullName email")
                .populate("verifiedBy", "fullName email")
                .sort({createdAt: -1})
                .skip(skip)
                .limit(Number(limit)),
            Payment.countDocuments(filter)
        ]);

        return {payments, total};
    }

    async findById(id) {
        return await Payment.findById(id)
            .populate("candidate", "fullName email")
            .populate("verifiedBy", "fullName email");
    }

    async updateStatus(id, status, verifiedBy, refundReason = "") {
        const update = {paymentStatus: status};
        if (verifiedBy) {
            update.verifiedBy = verifiedBy;
            update.verifiedAt = new Date();
        }
        if (refundReason) {
            update.refundReason = refundReason;
        }
        return await Payment.findByIdAndUpdate(id, update, {new: true})
            .populate("candidate", "fullName email")
            .populate("verifiedBy", "fullName email");
    }

    async create(paymentData) {
        return await Payment.create(paymentData);
    }

    async find(options) {
        return await Payment.findOne(options);
    }
}

module.exports = new PaymentRepository();

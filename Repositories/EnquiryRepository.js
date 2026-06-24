const CompanyEnquiry = require("../Models/CompanyEnquiry");

class EnquiryRepository {
    async findAndCountAll({page = 1, limit = 10, search = "", status = ""}) {
        const skip = (page - 1) * limit;

        const filter = {};
        if (status) {
            filter.status = status;
        }
        if (search) {
            filter.$or = [
                {companyName: {$regex: search, $options: "i"}},
                {contactPerson: {$regex: search, $options: "i"}},
                {email: {$regex: search, $options: "i"}},
                {industry: {$regex: search, $options: "i"}},
            ];
        }

        const [enquiries, total] = await Promise.all([
            CompanyEnquiry.find(filter)
                .populate("assignedExecutive", "fullName email")
                .populate("notes.author", "fullName email")
                .sort({createdAt: -1})
                .skip(skip)
                .limit(Number(limit)),
            CompanyEnquiry.countDocuments(filter)
        ]);

        return {enquiries, total};
    }

    async count(filter = {}) {
        return await CompanyEnquiry.countDocuments(filter);
    }

    async findById(id) {
        return await CompanyEnquiry.findById(id)
            .populate("assignedExecutive", "fullName email")
            .populate("notes.author", "fullName email");
    }

    async create(data) {
        const enquiry = new CompanyEnquiry(data);
        return await enquiry.save();
    }

    async update(id, updateData) {
        return await CompanyEnquiry.findByIdAndUpdate(id, updateData, {new: true})
            .populate("assignedExecutive", "fullName email")
            .populate("notes.author", "fullName email");
    }

    async addNote(id, noteData) {
        return await CompanyEnquiry.findByIdAndUpdate(
            id,
            {$push: {notes: noteData}},
            {new: true}
        )
            .populate("assignedExecutive", "fullName email")
            .populate("notes.author", "fullName email");
    }
}

module.exports = new EnquiryRepository();

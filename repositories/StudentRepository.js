const Student = require("../models/student.model");

class StudentRepository {
    async create(studentData) {
        return await Student.create(studentData);
    }

    async findById(id) {
        return await Student.findById(id);
    }

    async findByEmail(email) {
        return await Student.findOne({email});
    }

    async findByIdWithDetails(id) {
        return await Student.findById(id).populate("details");
    }

    async exists(email) {
        if (!email) {
            throw new Error("Email can't be empty");
        }

        const student = await this.findByEmail(email);

        return student && student.active;
    }
}

module.exports = new StudentRepository();
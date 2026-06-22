const StudentDetails = require('../Models/studentDetails');

class StudentDetailsRepository {
    async findById(id) {
        return await StudentDetails.findById(id);
    }

    async findByStudent(student) {
        return await StudentDetails.findOne({student});
    }

    async create(student) {
        return await StudentDetails.create({student: student});
    }
}

module.exports = new StudentDetailsRepository();
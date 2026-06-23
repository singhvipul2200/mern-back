const StudentDetails = require('../Models/studentDetails');

class StudentDetailsRepository {
    async findById(id) {
        return await StudentDetails.findById(id);
    }

    async findByStudent(student) {
        return await StudentDetails.findOne({student});
    }

    async create(details) {
        return await StudentDetails.create(details);
    }
}

module.exports = new StudentDetailsRepository();
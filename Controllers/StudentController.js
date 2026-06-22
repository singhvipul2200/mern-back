const StudentService = require("../Services/StudentService");

class StudentController {
    async getProfile(req, res) {
        return res.send(await StudentService.getProfile(req.student));
    }

    async getDetails(req, res) {
        return res.send(await StudentService.getDetails(req.student));
    }

    async saveDetails(req, res) {
        return res.send(await StudentService.saveDetails(req.body, req.student));
    }
}

module.exports = new StudentController();
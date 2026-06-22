const StudentService = require("../Services/StudentService");

class StudentController {
    async getProfile(req, res) {
        return res.send(await StudentService.getProfile(req.student));
    }

    async getDetails(req, res) {
        return res.send(await StudentService.getDetails(req.student));
    }

    async personalDetails(req, res) {
        return res.send(await StudentService.savePersonalDetails(req.body, req.student));
    }

    async educationDetails(req, res) {
        return res.send(await StudentService.saveEducationDetails(req.body, req.student));
    }

    async experienceDetails(req, res) {
        return res.send(await StudentService.saveExperienceDetails(req.body, req.student));
    }

    async careerDetails(req, res) {
        return res.send(await StudentService.saveCareerDetails(req.body, req.student));
    }
}

module.exports = new StudentController();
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

    async applyJob(req, res) {
        try {
            const result = await StudentService.applyJob(req.params.jobId, req.student);
            return res.status(201).send(result);
        } catch (error) {
            return res.status(error.statusCode || 500).send({
                success: false,
                message: error.message
            });
        }
    }

    async getAppliedJobs(req, res) {
        try {
            const result = await StudentService.getAppliedJobs(req.student);
            return res.status(200).send({
                success: true,
                data: result
            });
        } catch (error) {
            return res.status(500).send({
                success: false,
                message: error.message
            });
        }
    }

    async changePassword(req, res) {
        try {
            const result = await StudentService.changePassword(req.body, req.student);
            return res.status(200).send(result);
        } catch (error) {
            return res.status(error.statusCode || 500).send({
                success: false,
                message: error.message
            });
        }
    }

    async createPaymentOrder(req, res) {
        try {
            const result = await StudentService.createPaymentOrder(req.student);
            return res.status(201).send(result);
        } catch (error) {
            return res.status(error.statusCode || 500).send({
                success: false,
                message: error.message
            });
        }
    }

    async verifyPayment(req, res) {
        try {
            const result = await StudentService.verifyPayment(req.body, req.student);
            return res.status(200).send(result);
        } catch (error) {
            return res.status(error.statusCode || 500).send({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = new StudentController();
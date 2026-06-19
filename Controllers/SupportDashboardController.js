const SupportService = require("../Services/SupportService");
const Students = require("../Models/student.model");

class SupportDashboardController {
    async getDashboardData(req, res) {
        try {
            console.log("Inside Dashboard Controller");
            const students = await Students.find().populate("additionalDetails");

            console.log("Students:", students);

            const filteredStudents = students.filter((student) => student.additionalDetails);

            const response = {
                total: filteredStudents.length,
                pendingReview: 50,
                approved: 896,
                rejected: 200,
                students: filteredStudents.map(student => {
                    const obj = student.toObject();
                    delete obj.password;
                    delete obj.__v
                    delete obj._id;
                    obj.id = student.id;
                    return obj;
                }),
            }

            return res.status(200).json(response);
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "An unexpected error occurred",
            });
        }
    }

    async approveStudent(req, res) {
        const {id} = req.params;

        const student = Students.findById(id);
    }

    async rejectStudent(req, res) {
        const {id} = req.params;
    }
}

module.exports = new SupportDashboardController();
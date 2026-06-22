class SingUpResponse {
    constructor(student) {
        this.id = student._id;
        this.email = student.email;
        this.name = student.name;
    }
}

module.exports = SingUpResponse;
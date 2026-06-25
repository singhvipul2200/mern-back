class StudentResponse {
    constructor(student, account) {
        this.id = student._id?.toString();

        this.name = student.name;
        this.email = student.email;

        this.active = student.active;
        this.profileCompleted = account?.profileCompleted;
        this.applicationStatus = account?.applicationStatus;
        this.subscription = account.subscription
            ? {
                status: student.subscription.status,
                startDate: student.subscription.startDate,
                endDate: student.subscription.endDate,
                lastPaymentAmount: student.subscription.lastPaymentAmount,
            } : null;

        this.createdAt = student.createdAt;
        this.updatedAt = student.updatedAt;
    }
}

module.exports = StudentResponse;
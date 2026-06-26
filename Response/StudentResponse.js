class StudentResponse {
    constructor(student, account) {
        this.id = student._id?.toString();

        this.name = student.name;
        this.email = student.email;

        this.active = student.active;
        this.role = student.role;
        this.profileCompleted = account?.profileCompleted;
        this.applicationStatus = account?.applicationStatus;
        this.subscription = account?.subscription
            ? {
                status: account.subscription.status,
                startDate: account.subscription.startDate,
                endDate: account.subscription.endDate,
                lastPaymentAmount: account.subscription.lastPaymentAmount,
            } : null;

        this.createdAt = student.createdAt;
        this.updatedAt = student.updatedAt;
    }
}

module.exports = StudentResponse;
const UserRepo = require("../Repositories/UserRepository");
const PaymentService = require("../Services/PaymentService");
const PaymentRepository = require("../Repositories/PaymentRepository");
const RegistrationSettings = require("../Models/RegistrationSetting");
const validatePersonalDetails = require("../Validations/validatePersonalDetails");
const StudentDetailsRepository = require("../Repositories/StudentDetailsRepository");
const crypto = require("crypto");
const {HttpStatusCode} = require("axios");
const AppError = require("../errors/AppError");
const StudentResponse = require("../Response/StudentResponse");
const StudentDetailsResponse = require("../Response/StudentDetailsResponse");
const StudentAccount = require("../Models/StudentAccount");

/*

// ── Step 4: Career Preferences ────────────────────────────


// ── Step 5: Submit Application ────────────────────────────
exports.submitApplication = async (req, res) => {
    try {
        const updated = await StudentDetails.findOneAndUpdate(
            {_id: req.user.profileId},
            {$set: {profileCompleted: true, applicationStatus: "Under Review"}},
            {new: true}
        );
        return res.status(200).json({success: true, message: "Application submitted", data: updated});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
};

// ── Get Full Profile ──────────────────────────────────────
exports.getProfile = async (req, res) => {
    try {
        const profile = await StudentDetails.findById(req.user.profileId);
        if (!profile) return res.status(404).json({success: false, message: "Profile not found"});
        return res.status(200).json({success: true, data: profile});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
};

// ── Get Application Status ────────────────────────────────
exports.getApplicationStatus = async (req, res) => {
    try {
        const profile = await StudentDetails.findById(req.user.profileId).select(
            "applicationStatus recruiterComment registrationNumber membershipValidUntil accountStatus"
        );
        return res.status(200).json({success: true, data: profile});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
};

// ── Get Applied Jobs ──────────────────────────────────────
exports.getAppliedJobs = async (req, res) => {
    try {
        const profile = await StudentDetails.findById(req.user.profileId).select("appliedJobs");
        return res.status(200).json({success: true, data: profile.appliedJobs});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
};

// ── Change Password ───────────────────────────────────────
exports.changePassword = async (req, res) => {
    try {
        const bcrypt = require("bcrypt");
        const {currentPassword, newPassword} = req.body;

        const user = await StudentSignup.findById(req.user.id);
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({success: false, message: "Current password is incorrect"});
        }

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        return res.status(200).json({success: true, message: "Password updated successfully"});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
};


exports.createPaymentOrder = async (req, res) => {
    const user = req.user;

    if (!user) {
        throw new Error("Authentication Failed");
    }

    const student = await StudentSignup.findById(user.id)
        .populate('additionalDetails');

    if (student?.subscription?.status === "ACTIVE" &&
        student?.subscription?.endDate > new Date()) {
        return res.status(400).send({
            success: false,
            message: "Subscription is active"
        })
    }

    const isAllowed = true;

    if (!isAllowed) {
        throw new Error("User is not allowed to make payment");
    }

    const settings = await RegistrationSettings.findOne();

    // TODO: Amount and Currency
    const order = await PaymentService.createOrder({
        amount: settings.feeAmount, currency: "INR"
    });

    const {id, amount, currency, created_at, status} = order;

    await PaymentRepository.create({
        candidate: student._id,
        amount: amount,
        currency: currency,
        paymentStatus: "CREATED",
        orderId: id
    });

    res.status(201).send({
        orderId: id,
        amount: amount,
        currency: currency,
        student: {
            id: student._id,
            fullName: student.fullName,
            email: student.email,
        }
    });
}

// TODO: Validate the payment correctly
exports.verifyPayment = async (req, res) => {
    let errors = {};

    if (!req?.body.razorpay_order_id) {
        errors.razorpay_order_id = "Required"
    }

    if (!req?.body.razorpay_payment_id) {
        errors.razorpay_payment_id = "Required"
    }

    if (!req?.body.razorpay_signature) {
        errors.razorpay_signature = "Required"
    }

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({success: false, message: errors});
    }

    const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
    } = req.body;

    const user = req.user;

    const studentPayment = await PaymentRepository.find({candidate: user.id});

    if (studentPayment?.orderId !== razorpay_order_id) {
        return res.status(400).send({success: false, message: "Order is is incorrect for the user"});
    }

    const generatedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

    const isAuthentic = generatedSignature === razorpay_signature;

    if (!isAuthentic) {
        return res.status(400).json({
            success: false,
            message: "Payment verification failed Invalid Signature"
        });
    }

    const student = await StudentSignup.findById(user.id);

    if (student?.subscription.status === "ACTIVE" &&
        student?.subscription.endDate > new Date()) {
        return res.status(400).send({
            success: false,
            message: "Subscription is active"
        })
    }

    const payment = await PaymentRepository.find({orderId: razorpay_order_id});

    payment.completedAt = new Date();
    payment.paymentStatus = "SUCCESS";
    await payment.save();

    const settings = await RegistrationSettings.findOne();

    const startDate = new Date();
    const endDate =
        new Date(startDate);

    endDate.setMonth(
        endDate.getMonth() +
        settings.membershipDurationMonths
    );

    student.subscription = {
        status: "ACTIVE",
        startDate: startDate,
        endDate: endDate,
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        lastPaymentAmount: payment.amount
    };

    await student.save();

    return res.status(200).send({
        success: true,
        message: "Payment Verified",
        student: {
            id: student._id,
            fullName: student.fullName,
            email: student.email,
        }
    });
};
*/

class StudentService {
    async save({name, email, password}) {
        return await UserRepo.create({name, email, password, role: "STUDENT"});
    }

    async findByEmail(email) {
        return await UserRepo.findByEmail(email);
    }

    async update() {

    }

    async findById(id) {
        return await UserRepo.findById(id);
    }

    async saveDetails(data, student) {
        const savedDetails = await StudentDetailsRepository.findByStudentId(student._id);

        if (savedDetails) {
            throw new AppError(
                "You have already submitted your details",
                HttpStatusCode.Conflict,
                "DETAILS_ALREADY_SUBMITTED"
            );
        }

        const {personal, education, professional, career} = data;

        const {
            country,
            fullName,
            email,
            dateOfBirth,
            gender,
            whatsappNumber,
            mobileNumber,
            currentState,
            currentCity,
            currentPincode,
            currentAddress,
            PermanentState,
            PermanentCity,
            permanentPincode,
            permanentAddress,
            maritalStatus,
            preferredCommunicationLanguage,
        } = personal;

        const {
            highestQualification,
            collegeName,
            collegeState,
            branchSpecialization,
            passingYear,
        } = education;

        const {
            employmentStatus,
            hasExperience,
            totalExperience,
        } = professional;

        const {
            preferredJobRole,
            candidateType,
            workModes,
            preferredLocations,
            willingToRelocate,
            shifts,
            expectedSalary,
            salaryCurrency,
            availabilityToJoin,
            internationalClients,
            usTimezone,
            skills,
            resumeLink,
            githubProfile,
            linkedinProfile,
            portfolioWebsite,
        } = career;

        const details = {student: student};
        details.personalDetails = {
            dateOfBirth,
            gender: gender.toUpperCase(),
            whatsappNumber,
            mobileNumber,
            currentAddress: {
                state: currentState,
                city: currentCity,
                pincode: currentPincode,
                fullAddress: currentAddress,
            },
            permanentAddress: {
                state: PermanentState,
                city: PermanentCity,
                pincode: permanentPincode,
                fullAddress: permanentAddress,
            },
            nationality: country,
            maritalStatus: maritalStatus.toUpperCase(),
            preferredCommunicationLanguage: preferredCommunicationLanguage.toUpperCase(),
        };

        details.educationDetails = {
            highestQualification,
            collegeName,
            collegeState,
            branch: branchSpecialization,
            yearOfPassing: Number(passingYear),
        };

        details.experienceDetails = {
            currentEmploymentStatus: employmentStatus?.toUpperCase(),
            hasProfessionalExperience: hasExperience,
            totalWorkExperience: hasExperience ? totalExperience : undefined,
        };

        details.careerDetails = {
            preferredJobRoles: preferredJobRole.split(",").map(r => r.trim()),
            candidateType,
            workMode: workModes,
            preferredLocations: preferredLocations.split(",").map(l => l.trim()),
            willingToRelocate,
            preferredShift: shifts,
            expectedSalaryCTC: Number(expectedSalary),
            salaryCurrency,
            availabilityToJoin,
            comfortableWithInternationalClients: internationalClients === "Yes",
            comfortableWithInternationalTimezone: usTimezone === "Yes",
            keySkills: skills,
            resumeLink,
            githubProfile: githubProfile || undefined,
            linkedinProfile: linkedinProfile || undefined,
            portfolioWebsite: portfolioWebsite || undefined,
        };

        details.student = student;
        await StudentDetailsRepository.create(details);
        const studentAccount = await StudentAccount.findOne({student});
        studentAccount.profileCompleted = true;
        await studentAccount.save();

        return {success: true, message: "Details saved successfully"};
    }

    async getProfile(student) {
        const account = await StudentAccount.findOne({student});

        return new StudentResponse(student, account);
    }

    async getDetails(student) {
        const details = await StudentDetailsRepository.findByStudent(student);

        return new StudentDetailsResponse(student, details);
    }

    async getAllStudents() {
        const response = await UserRepo.find({role: "STUDENT"});

        return response;
    }
}

module.exports = new StudentService();
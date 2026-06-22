const StudentRepo = require("../repositories/StudentRepository");
const PaymentService = require("../Services/PaymentService");
const PaymentRepository = require("../repositories/PaymentRepository");
const RegistrationSettings = require("../models/RegistrationSetting");
const validatePersonalDetails = require("../Validations/validatePersonalDetails");
const StudentDetailsRepository = require("../repositories/StudentDetailsRepository");
const crypto = require("crypto");
const {HttpStatusCode} = require("axios");
const AppError = require("../errors/AppError");
const StudentResponse = require("../Response/StudentResponse");
const StudentDetailsResponse = require("../Response/StudentDetailsResponse");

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
        return await StudentRepo.create({name, email, password});
    }

    async findByEmail(email) {
        return await StudentRepo.findByEmail(email);
    }

    async update() {

    }

    async findById(id) {
        return await StudentRepo.findById(id);
    }

    async savePersonalDetails(personalData, student) {
        const {isValid, errors, data} = validatePersonalDetails(personalData);

        if (!isValid) {
            throw new AppError("Some details are missing", HttpStatusCode.UnprocessableEntity, "", errors);
        }

        let details = student.details;

        if (details) {
            details = await StudentDetailsRepository.findById(details._id);
        } else {
            details = await StudentDetailsRepository.create(student);
            student.details = details;
            await student.save();
        }

        details.personal = data;
        await details.save();

        return {success: true, message: "Successfully Saved Personal Details"};
    }

    async saveEducationDetails(data, student) {
        const {highestQualification, college, collegeState, branch, passingYear} = data;

        if (!student.details) {
            throw new AppError(
                "Please personal details first",
                HttpStatusCode.UnprocessableEntity,
                "MISSING_PERSONAL_DETAILS",
            );
        }

        const details = await StudentDetailsRepository.findById(student.details._id);

        if (!details || !details.personal) {
            throw new AppError("Please fill personal details first", HttpStatusCode.UnprocessableEntity, "MISSING_PERSONAL_DETAILS");
        }

        details.education = {
            highestQualification: highestQualification,
            college: college,
            collegeState: collegeState,
            branch: branch,
            yearOfPassing: passingYear,
        };

        await details.save();

        return {success: true, message: "Successfully Saved Education details"};
    }

    async saveExperienceDetails(data, student) {
        const {employmentStatus, hasFullTimeExperience, workExperience} = data;

        if (!student.details) {
            throw new AppError(
                "Please personal details first",
                HttpStatusCode.UnprocessableEntity,
                "MISSING_PERSONAL_DETAILS",
            );
        }

        const details = await StudentDetailsRepository.findById(student.details._id);

        if (!details || !details.education) {
            throw new AppError("education details missing", HttpStatusCode.UnprocessableEntity, "MISSING_EDUCATION_DETAILS")
        }


        details.experience = {
            employmentStatus,
            hasFullTimeExperience,
            workExperience
        }

        await details.save();

        return {success: true, message: "experience details saved successfully"};
    }

    async saveCareerDetails(data, student) {
        const {
            preferredJobRoles,
            candidateType,
            workMode,
            preferredLocations,
            willingToRelocate,
            preferredShift,
            expectedSalary,
            salaryCurrency,
            availabilityToJoin,
            comfortableWithInternationalClients,
            comfortableWithInternationalTimezone,
            keySkills,
            resumeLink,
            githubProfile,
            linkedinProfile,
            portfolioWebsite,
        } = data;

        if (!student.details) {
            throw new AppError(
                "Please personal details first",
                HttpStatusCode.UnprocessableEntity,
                "MISSING_PERSONAL_DETAILS",
            );
        }

        const details = await StudentDetailsRepository.findById(student.details._id);

        if (!details || !details.experience) {
            throw new AppError(
                "Please fill education details first",
                HttpStatusCode.UnprocessableEntity,
                "MISSING_EDUCATION_DETAILS"
            );
        }

        details.careerDetails = {
            preferredJobRoles,
            candidateType,
            workMode,
            preferredLocations,
            willingToRelocate,
            preferredShift,
            expectedSalary,
            salaryCurrency,
            availabilityToJoin,
            comfortableWithInternationalClients,
            comfortableWithInternationalTimezone,
            keySkills,
            resumeLink,
            githubProfile,
            linkedinProfile,
            portfolioWebsite,
        };
        
        await details.save();
        student.profileCompleted = true;
        await student.save();
        return {success: true, message: "Successfully saved career details"};
    }

    async getProfile(student) {
        return new StudentResponse(student);
    }

    async getDetails(student) {
        const details = await StudentDetailsRepository.findByStudent(student);

        return new StudentDetailsResponse(student, details);
    }
}

module.exports = new StudentService();
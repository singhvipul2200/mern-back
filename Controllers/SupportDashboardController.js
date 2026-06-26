const StudentSignup = require("../Models/StudentSignup");
const StudentDetails = require("../Models/studentDetails");
const CandidateReview = require("../Models/CandidateReview");
const AppError = require("../errors/AppError");
const {HttpStatusCode} = require("axios");

class SupportDashboardController {
    async getDashboardData(req, res, next) {
        try {
            // Get all students with their details
            const students = await StudentSignup.find({active: true})
                .select("-password -__v")
                .lean();

            // Get student IDs
            const studentIds = students.map(s => s._id);

            // Get all student details
            const studentDetails = await StudentDetails.find({
                student: {$in: studentIds}
            }).lean();

            // Get all reviews
            const reviews = await CandidateReview.find({
                candidate: {$in: studentIds}
            }).lean();

            // Create lookup maps
            const detailsMap = {};
            studentDetails.forEach(detail => {
                detailsMap[detail.student.toString()] = detail;
            });

            const reviewMap = {};
            reviews.forEach(review => {
                reviewMap[review.candidate.toString()] = review;
            });

            // Calculate stats
            let pendingReview = 0;
            let approved = 0;
            let rejected = 0;

            const enrichedStudents = students.map(student => {
                const detail = detailsMap[student._id.toString()];
                const review = reviewMap[student._id.toString()];

                // Determine status
                let reviewStatus = "PENDING";
                if (review) {
                    reviewStatus = review.status;
                    if (review.status === "APPROVED") approved++;
                    else if (review.status === "REJECTED") rejected++;
                } else {
                    pendingReview++;
                }

                return {
                    id: student._id,
                    fullName: student.fullName,
                    email: student.email,
                    mobileNumber: student.mobileNumber,
                    active: student.active,
                    registeredAt: student.createdAt,
                    profileCompleted: detail?.profileCompleted || false,
                    reviewStatus,
                    reviewComments: review?.comments || null,
                    reviewedAt: review?.reviewedAt || null,
                };
            });

            return res.status(200).json({
                success: true,
                message: "Dashboard data retrieved successfully",
                data: {
                    stats: {
                        total: students.length,
                        pendingReview,
                        approved,
                        rejected,
                    },
                    students: enrichedStudents,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    async approveStudent(req, res, next) {
        try {
            const {id} = req.params;
            const {comments} = req.body;

            // Validate student exists
            const student = await StudentSignup.findById(id);
            if (!student) {
                throw new AppError("Student not found", HttpStatusCode.NotFound, "STUDENT_NOT_FOUND");
            }

            // Check if already reviewed
            const existingReview = await CandidateReview.findOne({candidate: id});
            if (existingReview) {
                throw new AppError("Student has already been reviewed", HttpStatusCode.Conflict, "ALREADY_REVIEWED");
            }

            // Create approval review
            const review = await CandidateReview.create({
                candidate: id,
                reviewedBy: req.user.id,
                status: "APPROVED",
                comments: comments || "Profile approved",
            });

            // Sync with StudentAccount applicationStatus
            const StudentAccount = require("../Models/StudentAccount");
            const studentAccount = await StudentAccount.findOne({ student: id });
            if (studentAccount) {
                studentAccount.applicationStatus = "PENDING_PAYMENT";
                await studentAccount.save();
            }

            return res.status(200).json({
                success: true,
                message: "Student approved successfully",
                data: {
                    review,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    async rejectStudent(req, res, next) {
        try {
            const {id} = req.params;
            const {comments} = req.body;

            if (!comments || comments.trim().length === 0) {
                throw new AppError("Rejection reason is required", HttpStatusCode.BadRequest, "COMMENTS_REQUIRED");
            }

            // Validate student exists
            const student = await StudentSignup.findById(id);
            if (!student) {
                throw new AppError("Student not found", HttpStatusCode.NotFound, "STUDENT_NOT_FOUND");
            }

            // Check if already reviewed
            const existingReview = await CandidateReview.findOne({candidate: id});
            if (existingReview) {
                throw new AppError("Student has already been reviewed", HttpStatusCode.Conflict, "ALREADY_REVIEWED");
            }

            // Create rejection review
            const review = await CandidateReview.create({
                candidate: id,
                reviewedBy: req.user.id,
                status: "REJECTED",
                comments,
            });

            // Sync with StudentAccount applicationStatus
            const StudentAccount = require("../Models/StudentAccount");
            const studentAccount = await StudentAccount.findOne({ student: id });
            if (studentAccount) {
                studentAccount.applicationStatus = "REJECTED";
                await studentAccount.save();
            }

            return res.status(200).json({
                success: true,
                message: "Student rejected successfully",
                data: {
                    review,
                },
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new SupportDashboardController();
const CandidateRepository = require("../Repositories/CandidateRepository");
const SettingsRepository = require("../Repositories/SettingsRepository");
const NotificationService = require("./NotificationService");
const AuditLogService = require("./AuditLogService");

class CandidateService {
    async getCandidates(params) {
        return await CandidateRepository.findAndCountAll(params);
    }

    async getCandidateById(id) {
        const candidate = await CandidateRepository.findById(id);
        if (!candidate) {
            throw new Error("Candidate profile not found");
        }
        const reviewHistory = await CandidateRepository.getReviewLogs(candidate.student._id);
        return {
            candidate,
            reviewHistory,
        };
    }

    async approveCandidate(id, adminUser, comments = "Profile approved by administrator", ipAddress = "") {
        const candidateProfile = await CandidateRepository.findById(id);
        if (!candidateProfile) {
            throw new Error("Candidate profile not found");
        }

        if (candidateProfile.applicationStatus === "Approved") {
            throw new Error("Candidate is already approved");
        }

        // Get registration settings to determine validity duration
        const settings = await SettingsRepository.getRegistrationSetting();
        const durationMonths = settings ? settings.membershipDurationMonths : 12;

        const registrationDate = new Date();
        const membershipValidUntil = new Date();
        membershipValidUntil.setMonth(membershipValidUntil.getMonth() + durationMonths);

        // Generate a unique registration number if not already present
        let registrationNumber = candidateProfile.registrationNumber;
        if (!registrationNumber) {
            const year = new Date().getFullYear();
            const rand = Math.floor(1000 + Math.random() * 9000);
            registrationNumber = `HE-${year}-${rand}`;
        }

        const updatedProfile = await CandidateRepository.updateStatus(id, "Approved", comments, {
            registrationNumber,
            registrationDate,
            membershipValidUntil,
            accountStatus: "Active",
        });

        const studentUser = updatedProfile.student;

        // Sync with StudentAccount applicationStatus
        const StudentAccount = require("../Models/StudentAccount");
        const studentAccount = await StudentAccount.findOne({ student: studentUser._id });
        if (studentAccount) {
            studentAccount.applicationStatus = "PENDING_PAYMENT";
            await studentAccount.save();
        }

        // Log the review event
        await CandidateRepository.createReviewLog({
            candidate: studentUser._id,
            reviewedBy: adminUser.id,
            status: "APPROVED",
            comments,
        });

        // Record Audit log
        await AuditLogService.log({
            actorId: adminUser.id,
            actorEmail: adminUser.email,
            action: "CANDIDATE_APPROVAL",
            module: "CandidateReview",
            targetId: studentUser._id,
            details: {candidateName: studentUser.fullName, comments, registrationNumber},
            ipAddress,
        });

        // Send notifications
        await NotificationService.notifyCandidateApproved(
            studentUser._id,
            studentUser.email,
            studentUser.fullName
        );

        return updatedProfile;
    }

    async rejectCandidate(id, adminUser, comments, ipAddress = "") {
        if (!comments) {
            throw new Error("Rejection comments are required");
        }

        const candidateProfile = await CandidateRepository.findById(id);
        if (!candidateProfile) {
            throw new Error("Candidate profile not found");
        }

        if (candidateProfile.applicationStatus === "Rejected") {
            throw new Error("Candidate is already rejected");
        }

        const updatedProfile = await CandidateRepository.updateStatus(id, "Rejected", comments);
        const studentUser = updatedProfile.student;

        // Sync with StudentAccount applicationStatus
        const StudentAccount = require("../Models/StudentAccount");
        const studentAccount = await StudentAccount.findOne({ student: studentUser._id });
        if (studentAccount) {
            studentAccount.applicationStatus = "REJECTED";
            await studentAccount.save();
        }

        // Log the review event
        await CandidateRepository.createReviewLog({
            candidate: studentUser._id,
            reviewedBy: adminUser.id,
            status: "REJECTED",
            comments,
        });

        // Record Audit log
        await AuditLogService.log({
            actorId: adminUser.id,
            actorEmail: adminUser.email,
            action: "CANDIDATE_REJECTION",
            module: "CandidateReview",
            targetId: studentUser._id,
            details: {candidateName: studentUser.fullName, comments},
            ipAddress,
        });

        // Send notifications
        await NotificationService.notifyCandidateRejected(
            studentUser._id,
            studentUser.email,
            studentUser.fullName,
            comments
        );

        return updatedProfile;
    }

    async requestResubmission(id, adminUser, comments, ipAddress = "") {
        if (!comments) {
            throw new Error("Resubmission comments are required");
        }

        const candidateProfile = await CandidateRepository.findById(id);
        if (!candidateProfile) {
            throw new Error("Candidate profile not found");
        }

        const updatedProfile = await CandidateRepository.updateStatus(id, "Rejected", comments, {
            accountStatus: "Disabled",
        });
        const studentUser = updatedProfile.student;

        // Sync with StudentAccount applicationStatus
        const StudentAccount = require("../Models/StudentAccount");
        const studentAccount = await StudentAccount.findOne({ student: studentUser._id });
        if (studentAccount) {
            studentAccount.applicationStatus = "REJECTED";
            await studentAccount.save();
        }

        await CandidateRepository.createReviewLog({
            candidate: studentUser._id,
            reviewedBy: adminUser.id,
            status: "REJECTED",
            comments: `Resubmission requested: ${comments}`,
        });

        await AuditLogService.log({
            actorId: adminUser.id,
            actorEmail: adminUser.email,
            action: "CANDIDATE_RESUBMISSION_REQUEST",
            module: "CandidateReview",
            targetId: studentUser._id,
            details: {candidateName: studentUser.fullName, comments},
            ipAddress,
        });

        await NotificationService.notifyCandidateResubmissionRequested(
            studentUser._id,
            studentUser.fullName,
            comments
        );

        return updatedProfile;
    }
}

module.exports = new CandidateService();

const HrAccount = require("../models/HR.Account");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const HRAccount = require("../models/HR.Account");

const createHRAccount = async (req, res) => {
    try {
        const {FullName, Email, Password, MobileNumber} = req.body;
        const existingHR = await HrAccount.findOne({Email});
        if (existingHR) {
            return res.status(400).json({success: false, message: "Email already exists"});
        }
        const existingMobile = await HrAccount.findOne({MobileNumber});
        if (existingMobile) {
            return res.status(400).json({success: false, message: "Mobile number already exists"});
        }
        const hashedPassword = await bcrypt.hash(Password, 10);
        const newHR = new HrAccount({
            FullName,
            Email,
            Password: hashedPassword,
            MobileNumber
        });
        await newHR.save();
        return res.status(201).json({success: true, message: "HR account created successfully"});
    } catch (error) {
        console.error("Error in createHRAccount:", error);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};

const recruiterList = async (req, res) => {
    try {
        const recruiters = await HrAccount.find(); // Exclude the password field
        const TotalRecruiters = recruiters.length;
        const ActiveRecruiters = recruiters.filter(recruiter => recruiter.Status === "Active").length;
        const InactiveRecruiters = recruiters.filter(recruiter => recruiter.Status === "Inactive").length;
        return res.status(200).json({success: true, TotalRecruiters, ActiveRecruiters, InactiveRecruiters, recruiters});
    } catch (error) {
        console.error("Error in recruiterList:", error);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};


const recruiterById = async (req, res) => {
    try {
        const recruiter = await HRAccount.findById(req.params.id);
        if (!recruiter) {
            return res.status(404).json({success: false, message: "Recruiter not found"});
        }
        return res.status(200).json({success: true, data: recruiter});
    } catch (error) {
        console.error("Error in recruiterById:", error);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};


const recruiterStatus = async (req, res) => {
    try {

        const {Status} = req.body;
        const updatedEnquirey = await HRAccount.findByIdAndUpdate(
            req.params.id,
            {Status},
            {
                new: true,
                runValidators: true
            }
        );
        return res.status(200).json({success: true, data: updatedEnquirey});
    } catch (error) {
        console.error("Error in recruiterList:", error);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
}


const recruiterAccount = async (req, res) => {
    try {
        const deletedRecruiter = await HRAccount.findByIdAndDelete(req.params.id);
        return res.status(200).json({success: true, message: "Recruiter deleted successfully"});
    } catch (error) {
        console.error("Error in recruiterAccount:", error);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};


module.exports = {
    createHRAccount,
    recruiterList,
    recruiterById,
    recruiterStatus,
    recruiterAccount
};
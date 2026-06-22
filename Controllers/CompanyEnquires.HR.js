const mongoose = require('mongoose');

const recruiterRegistration = require("../models/RecruiterRegestration.HR");

const companyEnquiry = async (req, res) => {
    try {
        const {
            CompanyName,
            CompanyWebsite,
            CompanySize,
            ContactPersonName,
            BusinessEmailID,
            PhoneNumber,
            Industry,
            NumberOfPositionToHire,
            JobDesignation,
            ExperienceRequired,
            NeedYourServiceIn,
            PointOfDiscuissionForCallBAckRequest
        } = req.body;
        const newCompanyEnquiry = new recruiterRegistration({
            CompanyName,
            CompanyWebsite,
            CompanySize,
            ContactPersonName,
            BusinessEmailID,
            PhoneNumber,
            Industry,

            NumberOfPositionToHire,
            JobDesignation,
            ExperienceRequired,
            NeedYourServiceIn,
            PointOfDiscuissionForCallBAckRequest
        });

        await newCompanyEnquiry.save();
        return res.status(201).json({success: true, message: "Company enquiry submitted successfully"});

    } catch (error) {
        console.error("Error in companyEnquiry:", error);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};

const getAllEnquiries = async (req, res) => {
    try {
        const enquiries = await recruiterRegistration.find();
        const TotalEnquiries = enquiries.length;
        const TodayEnquiries = enquiries.filter(enquiry => {
            const today = new Date();
            const enquiryDate = new Date(enquiry.Enquirydate);
            return enquiryDate.toDateString() === today.toDateString();
        }).length;

        const monthlyEnquiries = enquiries.filter(enquiry => {
            const today = new Date();
            const enquiryDate = new Date(enquiry.Enquirydate);
            return enquiryDate.getMonth() === today.getMonth() && enquiryDate.getFullYear() === today.getFullYear();
        }).length;

        const weeklyEnquiries = enquiries.filter(enquiry => {
            const today = new Date();
            const enquiryDate = new Date(enquiry.Enquirydate);
            const oneWeekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
            return enquiryDate >= oneWeekAgo && enquiryDate <= today;
        }).length;
        return res.status(200).json({
            success: true,
            TotalEnquiries,
            TodayEnquiries,
            monthlyEnquiries,
            weeklyEnquiries,
            data: enquiries
        });
    } catch (error) {
        console.error("Error in getAllEnquiries:", error);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};


const getEnquiryById = async (req, res) => {
    try {
        const enquiry = await recruiterRegistration.findById(req.params.id);
        return res.status(200).json({success: true, data: enquiry});
    } catch (error) {
        console.error("Error in getEnquiryById:", error);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};


const updateEnquiryStatus = async (req, res) => {
    try {
        const {status} = req.body;
        const updatedEnquiry = await recruiterRegistration.findByIdAndUpdate(
            req.params.id,
            {status},
            {new: true}
        );
        return res.status(200).json({success: true, data: updatedEnquiry});
    } catch (error) {
        console.error("Error in updateEnquiryStatus:", error);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};


module.exports = {
    companyEnquiry,
    getAllEnquiries,
    getEnquiryById,
    updateEnquiryStatus
};
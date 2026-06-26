const AdminUser = require("../Models/AdminUser");
const WebsiteMetrics = require("../Models/WebsiteMetric");
const RegistrationSettings = require("../Models/RegistrationSetting");
const UseRepo = require("../Repositories/UserRepository");
const bcrypt = require("bcrypt");

async function saveDummyData() {
    // await saveDummyMetrics();
    // console.log("Dummy Metrics Saved!");

    await saveDummySettings();
    console.log("Dummy Settings Saved!");

    await saveDummyJobs();
    console.log("Dummy Jobs Saved!");

    await saveAdmin();
    console.log("Dummy Admin Saved!");

    await saveSuperAdmin();
    console.log("SuperAdmin Saved!");
}

async function saveDummyMetrics() {
    const dummyMetrics = await WebsiteMetrics.find();
    if (dummyMetrics && dummyMetrics.length <= 0) {
        await WebsiteMetrics.create({
                activeJobs: 500,
                placements: 200,
                companies: 60,
                successRate: 75,
                employerCommission: 12,
                clientSatisfaction: 65
            }
        );
    }
}

async function saveDummySettings() {
    if (await RegistrationSettings.findOne()) {
        return;
    }

    return await RegistrationSettings.create({
        feeAmount: 50000,
        membershipDurationMonths: 12,
    });
}

const JobPosting = require("../Models/JobPostingmodel.HR");
const HrAccount = require("../Models/HR.Account");

async function saveDummyJobs() {


    try {
        const existingJob = await JobPosting.findOne();

        if (existingJob) {
            console.log("Jobs already exist. Skipping dummy data insertion.");
            return;
        }

        const Hr = await HrAccount.create({
            FullName: "Dummy Hr",
            Email: "hr@test.com",
            Password: "dummyPassword",
            MobileNumber: "+91 1234567890",
        });

        const jobs = [];

        const departments = ["HR", "technical", "nontechnical"];
        const employmentTypes = ["fulltime", "parttime", "internship"];
        const locations = [
            "Delhi",
            "Mumbai",
            "Bangalore",
            "Hyderabad",
            "Pune",
            "Chennai",
            "Noida",
            "Gurgaon"
        ];

        for (let i = 1; i <= 56; i++) {
            jobs.push({
                jobTitle: `Software Engineer ${i}`,
                Department:
                    departments[Math.floor(Math.random() * departments.length)],
                Location:
                    locations[Math.floor(Math.random() * locations.length)],
                EmploymentType:
                    employmentTypes[Math.floor(Math.random() * employmentTypes.length)],
                ExperienceRequired: `${Math.floor(Math.random() * 5)}-${
                    Math.floor(Math.random() * 5) + 5
                } years`,
                TotalVacancies: Math.floor(Math.random() * 20) + 1,
                TotalClientCompanies: Math.floor(Math.random() * 10) + 1,
                JobDescription:
                    "We are looking for a motivated professional to join our growing team.",
                SkillsRequired: [
                    "Communication",
                    "Problem Solving",
                    "Teamwork",
                    "JavaScript",
                    "Node.js"
                ],
                EligibilityCriteria:
                    "Bachelor's degree in a relevant field.",
                PostedBy: Hr,
                JobStatus: "Active"
            });
        }

        await JobPosting.insertMany(jobs);

        console.log("50 dummy jobs inserted successfully.");
    } catch (error) {
        console.error("Error inserting dummy jobs:", error);
    }
}

async function saveAdmin() {
    try {
        if (await UseRepo.existsByEmail("admin@test.com")) {
            console.log("Legacy admin user already exists.");
            return;
        }

        await UseRepo.create({
            name: "Admin User",
            email: "admin@test.com",
            password: await bcrypt.hash("admin@123", 12),
            active: true,
            locked: false,
            role: "SUPER_ADMIN",
        });
    } catch (err) {
        console.warn("saveAdmin skipped:", err.message);
    }
}

async function saveSuperAdmin() {
    const existing = await AdminUser.findOne({ email: "superadmin@hireedge.com" });
    if (existing) {
        console.log("SuperAdmin already exists → superadmin@hireedge.com / Admin@123");
        return;
    }

    // Password is auto-hashed by AdminUser pre-save hook
    await AdminUser.create({
        fullName: "Super Admin",
        email: "superadmin@hireedge.com",
        password: "Admin@123",
        mobileNumber: "9000000000",
        role: "SUPER_ADMIN",
        status: "Active",
    });

    console.log("SuperAdmin created → superadmin@hireedge.com / Admin@123");
}

module.exports = saveDummyData;
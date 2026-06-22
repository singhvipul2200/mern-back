const AdminUser = require("../Models/AdminUser");
const WebsiteMetrics = require("../Models/WebsiteMetric");
const RegistrationSettings = require("../Models/RegistrationSetting");

async function saveDummyData() {
    await saveDummyAdmin();
    console.log("Dummy Admin Saved!");

    await saveDummyMetrics();
    console.log("Dummy Metrics Saved!");

    await saveDummySettings();
    console.log("Dummy Settings Saved!");

    await saveDummyJobs();
    console.log("Dummy Jobs Saved!");
}

async function saveDummyAdmin() {
    if (await AdminUser.exists({email: "admin@test.com"})) {
        console.log("\x1b[32m");
        console.log("Admin User was already exists printing hardcoded admin...");
        console.log("Email: admin@test.com");
        console.log("Password: admin@123");

        console.log("\x1b[0m");
        return;
    }

    const response = await AdminUser.create({
        fullName: "Admin User",
        email: "admin@test.com",
        password: "admin@123",
        mobileNumber: "9876543210",
        role: "SUPER_ADMIN",
        status: "Active"
    });

    console.log("Admin User saved successfully.");
    console.log(response);

    console.log("Email: ", response?.email);
    console.log("Password: ", response?.password);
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

module.exports = saveDummyData;
const axios = require("axios");

const BASE = "http://localhost:5001/api/public/recruiter-registration";

const validPayload = {
    CompanyName: "TechCorp Pvt Ltd",
    CompanyWebsite: "https://techcorp.com",
    CompanySize: "51-200",
    ContactPersonName: "Ravi Sharma",
    BusinessEmailID: "ravi@techcorp.com",
    PhoneNumber: "9876543210",
    Industry: "IT",
    NumberOfPositionToHire: 5,
    JobDesignation: "Backend Developer",
    ExperienceRequired: "2-4 years",
    NeedYourServiceIn: "Lateral Hiring",
    PointOfDiscuissionForCallBAckRequest: "Looking for Node.js developers urgently",
};

const run = async () => {
    console.log("--- Recruiter Registration API Tests ---\n");

    // Test 1: Valid submission
    try {
        console.log("Test 1: Valid submission...");
        const res = await axios.post(BASE, validPayload);
        console.log("PASS  Status:", res.status);
        console.log("      Message:", res.data.message);
        console.log("      ID:", res.data.data.registration._id, "\n");
    } catch (err) {
        console.log("FAIL  Status:", err.response?.status);
        console.log("      Message:", err.response?.data?.message, "\n");
    }

    //  Duplicate email
    try {
        console.log("Test 2: Duplicate email (same payload again)...");
        await axios.post(BASE, validPayload);
        console.log("FAIL  Expected 400 but got 2xx\n");
    } catch (err) {
        if (err.response?.status === 400) {
            console.log("PASS  Status:", err.response.status);
            console.log("      Message:", err.response.data.message, "\n");
        } else {
            console.log("FAIL  Status:", err.response?.status);
            console.log("      Message:", err.response?.data?.message, "\n");
        }
    }

    // Test 3: Validation failure — missing required fields
    try {
        console.log("Test 3: Validation failure (missing fields)...");
        await axios.post(BASE, { CompanyName: "Only Name" });
        console.log("FAIL  Expected 400 but got 2xx\n");
    } catch (err) {
        if (err.response?.status === 400) {
            console.log("PASS  Status:", err.response.status);
            console.log("      Message:", err.response.data.message, "\n");
        } else {
            console.log("FAIL  Status:", err.response?.status);
            console.log("      Message:", err.response?.data?.message, "\n");
        }
    }

    // Test 4: Invalid enum value
    try {
        console.log("Test 4: Invalid Industry enum value...");
        await axios.post(BASE, { ...validPayload, BusinessEmailID: "other@test.com", Industry: "Agriculture" });
        console.log("FAIL  Expected 400 but got 2xx\n");
    } catch (err) {
        if (err.response?.status === 400) {
            console.log("PASS  Status:", err.response.status);
            console.log("      Message:", err.response.data.message, "\n");
        } else {
            console.log("FAIL  Status:", err.response?.status);
            console.log("      Message:", err.response?.data?.message, "\n");
        }
    }

    console.log("--- Done ---");
};

run();

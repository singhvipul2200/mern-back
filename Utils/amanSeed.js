const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");

// Load Environment variables from .env
dotenv.config();

const connectDB = require("../Config/db");

// Models import
const AdminUser = require("../Models/AdminUser");


const seedDatabase = async () => {
    try {
        await connectDB();
        const db = mongoose.connection.db;
        console.log("[Seeder] Connected to MongoDB database.");

        // ── Clear Collections ────────────────────────────────────
        console.log("[Seeder] Wiping old data from collections...");
        await AdminUser.deleteMany({});

        console.log("[Seeder] Collections cleared successfully.");

        console.log("[Seeder] Seeding Admin data...");
        const superAdmin = await AdminUser.create({
            fullName: "Super Admin User",
            email: "admin@hireedge.com",
            password: "adminpassword123", // Mongoose pre-save hashes this
            mobileNumber: "9999988888",
            role: "SUPER_ADMIN",
            status: "Active",
        });

    } catch (error) {
        console.error("[Seeder] Error seeding database:", error);
    }
};

seedDatabase().then(() => {
    console.log("[Seeder] Database seeding completed.");
    mongoose.connection.close();
});
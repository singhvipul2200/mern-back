const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;

        if (!mongoUri) {

            throw new Error("MongoDB connection string is missing. Set MONGO_URI or MONGO_URL.");
        }

        await mongoose.connect(mongoUri);
        console.log(`MongoDB Connected:${mongoUri}`);

        console.log(`MongoDB Connected: ${mongoose.connection.host}`);

        mongoose.connection.on("error", (err) => {
            console.error("MongoDB Error:", err);
        });

        mongoose.connection.on("disconnected", () => {
            console.warn("MongoDB Disconnected");
        });

    } catch (error) {
        console.error("Failed to connect to MongoDB:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;

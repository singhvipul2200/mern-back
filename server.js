require("dotenv").config();
const app = require("./app");
const connectDb = require("./Config/db");
const scheduleRecruiterExpiryCheck = require("./Jobs/recruiterExpiryCheck");

connectDb().then(() => {
    console.log("Connected to Database");
    
    // Initialize scheduled cron jobs
    scheduleRecruiterExpiryCheck();
    console.log("✓ Cron jobs initialized");
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`Server Started at: http://localhost:${PORT}`);
    console.log(`Swagger Docs http://localhost:${PORT}/api/admin/docs`);
});

require("./Utils/SaveDummyData")();

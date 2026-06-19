const axios = require("axios");

const PORT = process.env.PORT || 5001;

const runTests = async () => {
  console.log(`[Test runner] Targeting running server on http://localhost:${PORT}`);

  try {
    console.log("[Test runner] Sending login request to /api/admin/auth/login...");
    const response = await axios.post(`http://localhost:${PORT}/api/admin/auth/login`, {
      email: "admin@hireedge.com",
      password: "adminpassword123",
    });

    if (response.data.success && response.data.data.accessToken) {
      console.log("✅ LOGIN SUCCESSFUL!");
      console.log("Access Token received:", response.data.data.accessToken.substring(0, 30) + "...");
    } else {
      console.error("❌ Login failed: Invalid response payload");
      process.exit(1);
    }

    console.log("[Test runner] Sending request with missing email to test Joi validation...");
    try {
      await axios.post(`http://localhost:${PORT}/api/admin/auth/login`, {
        password: "adminpassword123",
      });
      console.error("❌ Joi validation test failed: Request with missing email did not return error");
      process.exit(1);
    } catch (err) {
      if (err.response && err.response.status === 400) {
        console.log("✅ JOI VALIDATION WORKING! Returned 400 Bad Request:", err.response.data.message);
      } else {
        console.error("❌ Joi validation test failed: Unexpected response status", err.message);
        process.exit(1);
      }
    }

    console.log("[Test runner] All tests completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ API verification tests failed:", error.message);
    if (error.response) {
      console.error("Response details:", error.response.data);
    }
    process.exit(1);
  }
};

runTests();

const express = require("express");
const app = express();

const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const studentRoutes = require("./Routes/student.routes");
const HR = require("./Routes/Routes.HR");
const adminRoutes = require("./Routes/admin.routes");
const publicRoutes = require("./Routes/publicRoutes");

const { mongoSanitizer } = require("./Middlewares/mongoSanitize");
const { xssSanitizer } = require("./Middlewares/xss");
const { swaggerUi, swaggerSpec } = require("./Docs/swagger");
const supportDashboardRoutes = require("./Routes/admin/supportDashboard.routes");
const errorHandler = require("./Middlewares/errorHandler");
const authRoutes = require("./Routes/auth.routes");

// Security Middleware
app.use(helmet({
    contentSecurityPolicy: false, // Turn off CSP if testing swagger page styles locally
}));

// 2. CORS configuration with full support for credential-based authentication (HttpOnly cookies)
app.use(cors({
    origin: true, // Allow frontend origin dynamically
    credentials: true,
}));

// 3. Request rate limiters (protect admin auth and general endpoints from brute force)
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes window
    max: 200, // limit each IP to 200 requests per window
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests from this IP. Please try again after 15 minutes.",
    },
});
app.use("/api/admin", apiLimiter);

// 4. Basic request parsers
app.use(express.json({ limit: "15kb" }));
app.use(express.urlencoded({ extended: true, limit: "15kb" }));

// 5. Cookie Parser
app.use(cookieParser());

// 6. Custom NoSQL Injection Protection
app.use(mongoSanitizer);

// 7. Custom XSS Sanitizer
app.use(xssSanitizer);

// ── Documentation Route ──────────────────────────────────
// Swagger OpenAPI documentation interface for Admin Module

app.use("/api/admin/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/public", publicRoutes);
app.use("/api/auth", authRoutes);


// B. Recruiter / HR Portal endpoints
app.use("/api/hr", HR);
app.use("/api/student", studentRoutes);

// C. Admin Module endpoints
app.use("/api/admin", adminRoutes);
app.use("/api/support/dashboard", supportDashboardRoutes);

// D. User Routes
const userRoutes = require("./Routes/user.routes");
app.use("/api/users", userRoutes);

// ── 404 handler (must be after all routes) ───────────────
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Resource not found on this server",
    });
});

// ── Centralized Express Error Handling Middleware ────────
app.use(errorHandler);

module.exports = app;
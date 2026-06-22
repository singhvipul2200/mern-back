const express = require("express");
const app = express();

// Quick request logger to help debug incoming requests
app.use((req, res, next) => {
    console.log(new Date().toISOString(), req.method, req.originalUrl);
    next();
});

const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const studentRoutes = require("./Routes/api");
const HR = require("./Routes/Routes.HR");
const adminRoutes = require("./Routes/admin.routes");
const publicRoutes = require("./Routes/publicRoutes");

const {mongoSanitizer} = require("./Middlewares/mongoSanitize");
const {xssSanitizer} = require("./Middlewares/xss");
const {swaggerUi, swaggerSpec} = require("./Docs/swagger");
const errorHandler = require("./Middlewares/errorHandler");
const supportDashboardRoutes = require("./Routes/admin/supportDashboard.routes");
const ErrorHandler = require("./Middlewares/ErrorHandlerMiddleware");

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
app.use(express.json({limit: "15kb"}));
app.use(express.urlencoded({extended: true, limit: "15kb"}));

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

// Helper: list registered routes (prints to console) — useful during debugging
const listRegisteredRoutes = () => {
    try {
        const routes = [];
        app._router.stack.forEach((m) => {
            if (m.route && m.route.path) {
                const methods = Object.keys(m.route.methods).map(x => x.toUpperCase()).join(',');
                routes.push(`${methods} ${m.route.path}`);
            } else if (m.name === 'router' && m.handle && m.handle.stack) {
                m.handle.stack.forEach((r) => {
                    if (r.route && r.route.path) {
                        const methods = Object.keys(r.route.methods).map(x => x.toUpperCase()).join(',');
                        routes.push(`${methods} ${r.route.path}`);
                    }
                });
            }
        });
        console.log('Registered routes:\n' + routes.join('\n'));
    } catch (err) {
        console.warn('Could not list routes:', err.message);
    }
};

// Print routes once (server startup will call this from server.js if needed)
setImmediate(listRegisteredRoutes);

// ── API Routes ──────────────────────────────────────────

// A. Student Portal endpoints (Onboarding, Authentication, and Profiles)
app.use("/api", studentRoutes);

// B. Recruiter / HR Portal endpoints
app.use("/api/hr", HR);

// Centralized error handler registered last
app.use(errorHandler);

// C. Admin Module endpoints
app.use("/api/admin", adminRoutes);
app.use("/api/support/dashboard", supportDashboardRoutes);

// ── Background Jobs ──────────────────────────────────────
// Initialize scheduled jobs (cron)
const scheduleRecruiterExpiryCheck = require("./Jobs/recruiterExpiryCheck");
scheduleRecruiterExpiryCheck(); // Start recruiter expiry notification cron job

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Resource not found on this server",
    });
});

// ── Centralized Express Error Handling Middleware ────────
app.use(ErrorHandler);

module.exports = app;
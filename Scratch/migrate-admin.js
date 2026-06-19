const fs = require("fs");
const path = require("path");

const rootDir = path.join(__dirname, "..");
const srcDir = path.join(rootDir, "src");

// Helpers to ensure directories exist
function ensureDirExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dirPath}`);
  }
}

// Map files and directories to copy
const migrationMap = [
  // 1. Constants
  { src: "constants/roles.js", dest: "constants/roles.js" },
  { src: "constants/status.js", dest: "constants/status.js" },

  // 2. Models
  { src: "models/AdminUser.js", dest: "models/AdminUser.js" },
  { src: "models/AuditLog.js", dest: "models/AuditLog.js" },
  { src: "models/CandidateReview.js", dest: "models/CandidateReview.js" },
  { src: "models/CompanyEnquiry.js", dest: "models/CompanyEnquiry.js" },
  { src: "models/Job.js", dest: "models/Job.js" },
  { src: "models/Notification.js", dest: "models/Notification.js" },
  { src: "models/Payment.js", dest: "models/Payment.js" },
  { src: "models/RegistrationSetting.js", dest: "models/RegistrationSetting.js" },
  { src: "models/WebsiteMetric.js", dest: "models/WebsiteMetric.js" },

  // 3. Repositories (updates relative model lookup level)
  { src: "repositories/AdminUserRepository.js", dest: "repositories/AdminUserRepository.js" },
  { src: "repositories/AuditLogRepository.js", dest: "repositories/AuditLogRepository.js" },
  { src: "repositories/CandidateRepository.js", dest: "repositories/CandidateRepository.js", adjustRepoImports: true },
  { src: "repositories/EnquiryRepository.js", dest: "repositories/EnquiryRepository.js" },
  { src: "repositories/JobRepository.js", dest: "repositories/JobRepository.js" },
  { src: "repositories/NotificationRepository.js", dest: "repositories/NotificationRepository.js" },
  { src: "repositories/PaymentRepository.js", dest: "repositories/PaymentRepository.js", adjustRepoImports: true },
  { src: "repositories/SubAdminRepository.js", dest: "repositories/SubAdminRepository.js" },
  { src: "repositories/SettingsRepository.js", dest: "repositories/SettingsRepository.js" },

  // 4. Services
  { src: "services/AuthService.js", dest: "services/AuthService.js" },
  { src: "services/AuditLogService.js", dest: "services/AuditLogService.js" },
  { src: "services/CandidateService.js", dest: "services/CandidateService.js" },
  { src: "services/DashboardService.js", dest: "services/DashboardService.js", adjustServiceImports: true },
  { src: "services/EnquiryService.js", dest: "services/EnquiryService.js" },
  { src: "services/JobService.js", dest: "services/JobService.js" },
  { src: "services/NotificationService.js", dest: "services/NotificationService.js" },
  { src: "services/PaymentService.js", dest: "services/PaymentService.js" },
  { src: "services/SubAdminService.js", dest: "services/SubAdminService.js" },

  // 5. Validations
  { src: "validations/admin.validation.js", dest: "validations/admin.validation.js" },

  // 6. Middlewares (folder casing is capitalized Middlewares, auth.js renamed to adminAuth.js)
  { src: "middlewares/auth.js", dest: "Middlewares/adminAuth.js" },
  { src: "middlewares/rbac.js", dest: "Middlewares/rbac.js" },
  { src: "middlewares/permissions.js", dest: "Middlewares/permissions.js" },
  { src: "middlewares/validate.js", dest: "Middlewares/validate.js" },
  { src: "middlewares/mongoSanitize.js", dest: "Middlewares/mongoSanitize.js" },
  { src: "middlewares/xss.js", dest: "Middlewares/xss.js" },

  // 7. Controllers (folder casing is capitalized Controllers)
  { src: "controllers/AuthController.js", dest: "Controllers/AuthController.js" },
  { src: "controllers/CandidateController.js", dest: "Controllers/CandidateController.js" },
  { src: "controllers/DashboardController.js", dest: "Controllers/DashboardController.js" },
  { src: "controllers/EnquiryController.js", dest: "Controllers/EnquiryController.js" },
  { src: "controllers/JobController.js", dest: "Controllers/JobController.js" },
  { src: "controllers/PaymentController.js", dest: "Controllers/PaymentController.js" },
  { src: "controllers/SettingsController.js", dest: "Controllers/SettingsController.js" },
  { src: "controllers/SubAdminController.js", dest: "Controllers/SubAdminController.js" },

  // 8. Utils
  { src: "utils/seedAdmin.js", dest: "utils/seedAdmin.js" },

  // 9. Docs
  { src: "docs/swagger.js", dest: "docs/swagger.js" },
  { src: "docs/swagger-docs.js", dest: "docs/swagger-docs.js" },

  // 10. Routes (index wrapper goes to routes/admin.routes.js, sub-routes go under routes/admin/)
  { src: "routes/index.js", dest: "routes/admin.routes.js", adjustIndexRoutes: true },
  { src: "routes/auth.routes.js", dest: "routes/admin/auth.routes.js", adjustSubRoutes: true },
  { src: "routes/candidate.routes.js", dest: "routes/admin/candidate.routes.js", adjustSubRoutes: true },
  { src: "routes/dashboard.routes.js", dest: "routes/admin/dashboard.routes.js", adjustSubRoutes: true },
  { src: "routes/enquiry.routes.js", dest: "routes/admin/enquiry.routes.js", adjustSubRoutes: true },
  { src: "routes/job.routes.js", dest: "routes/admin/job.routes.js", adjustSubRoutes: true },
  { src: "routes/payment.routes.js", dest: "routes/admin/payment.routes.js", adjustSubRoutes: true },
  { src: "routes/settings.routes.js", dest: "routes/admin/settings.routes.js", adjustSubRoutes: true },
  { src: "routes/subadmin.routes.js", dest: "routes/admin/subadmin.routes.js", adjustSubRoutes: true },
];

function migrate() {
  console.log("Starting migration of admin portal files to root structure...");

  for (const item of migrationMap) {
    const srcPath = path.join(srcDir, item.src);
    const destPath = path.join(rootDir, item.dest);

    ensureDirExists(path.dirname(destPath));

    if (!fs.existsSync(srcPath)) {
      console.warn(`[Warning] Source file not found: ${srcPath}`);
      continue;
    }

    let content = fs.readFileSync(srcPath, "utf8");

    // Perform path adjustments for specific files
    if (item.adjustRepoImports) {
      // e.g. change ../../models/StudentDetails to ../models/StudentDetails
      content = content.replace(/\.\.\/\.\.\/models\//g, "../models/");
    }

    if (item.adjustServiceImports) {
      // e.g. change ../../models/StudentDetails to ../models/StudentDetails
      content = content.replace(/\.\.\/\.\.\/models\//g, "../models/");
    }

    if (item.adjustIndexRoutes) {
      // e.g. change require("./auth.routes") to require("./admin/auth.routes")
      content = content.replace(/require\("\.\//g, 'require("./admin/');
    }

    if (item.adjustSubRoutes) {
      // e.g. require("../controllers/...") to require("../../Controllers/...")
      content = content.replace(/require\("\.\.\/controllers\//g, 'require("../../Controllers/');
      // require("../middlewares/auth") to require("../../Middlewares/adminAuth")
      content = content.replace(/require\("\.\.\/middlewares\/auth"\)/g, 'require("../../Middlewares/adminAuth")');
      // require("../middlewares/...") to require("../../Middlewares/...")
      content = content.replace(/require\("\.\.\/middlewares\//g, 'require("../../Middlewares/');
      // require("../validations/...") to require("../../validations/...")
      content = content.replace(/require\("\.\.\/validations\//g, 'require("../../validations/');
    }

    // Replace other common path differences if any
    // e.g. in middlewares/auth.js: require("../repositories/...") -> require("../repositories/...") (no change)

    fs.writeFileSync(destPath, content, "utf8");
    console.log(`Migrated: ${item.src} -> ${item.dest}`);
  }

  console.log("Migration complete!");
}

migrate();

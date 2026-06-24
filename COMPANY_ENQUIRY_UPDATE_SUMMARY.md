# 📋 COMPANY ENQUIRY MODULE - COMPLETE UPDATE SUMMARY

**Date:** January 2025  
**Module:** Company Enquiries  
**Status:** ✅ COMPLETED

---

## 🎯 OBJECTIVE

Update the Company Enquiry module to match the UI requirements from the admin dashboard, consolidate two separate enquiry systems into one unified module, and ensure proper integration with admin permissions.

---

## 📊 BEFORE vs AFTER COMPARISON

### **BEFORE (2 Separate Systems):**

| System | Model | Status Values | Fields Count | Issues |
|--------|-------|---------------|--------------|--------|
| Admin System | CompanyEnquiry | NEW, IN_PROGRESS, CONVERTED, CLOSED | 5 basic fields | Missing 7 critical fields |
| HR Public Form | RecruiterRegistration | New, Contacted, InProgress | 13 fields | No admin integration |

### **AFTER (Unified System):**

| Aspect | Details |
|--------|---------|
| **Model** | CompanyEnquiry (enhanced) |
| **Status Values** | New, Contacted, In Progress |
| **Total Fields** | 15 complete fields |
| **Integration** | Full admin + sub-admin permission support |
| **Features** | Stats dashboard, audit logs, notifications, CSV export |

---

## 🔧 CHANGES MADE

### **1. MODEL UPDATES** (`Models/CompanyEnquiry.js`)

#### **Fields Added:**
- ✅ `companyWebsite` - Company website URL (optional)
- ✅ `companySize` - Company size bracket (required)
- ✅ `industry` - Industry sector with 16 options (required)
- ✅ `numberOfPositions` - Number of positions to hire (required)
- ✅ `jobDesignation` - Job title/role (required)
- ✅ `experienceRequired` - Experience requirement (required)
- ✅ `servicesRequired` - Array of services (multiple checkboxes, required)
- ✅ `discussionPoints` - Callback discussion points (optional)
- ✅ `privacyPolicyAccepted` - Privacy policy flag (required)

#### **Fields Renamed:**
- `mobileNumber` → `phoneNumber`

#### **Fields Removed:**
- ❌ Old status values: `CONVERTED`, `CLOSED`

#### **Status Values Updated:**
- `NEW` → `New`
- `IN_PROGRESS` → `In Progress`
- Added: `Contacted`

#### **Database Indexes Added:**
```javascript
- createdAt (descending)
- companyName + email (compound)
- status + createdAt (compound)
```

---

### **2. SERVICE LAYER UPDATES** (`Services/EnquiryService.js`)

#### **Methods Added:**
- ✅ `getEnquiryStats()` - Calculate dashboard statistics
  - Total enquiries
  - Today's enquiries
  - This week's enquiries
  - This month's enquiries

- ✅ `createEnquiry(enquiryData)` - Create new enquiry from public form
  - Validates privacy policy acceptance
  - Validates services selection
  - Auto-sets status to "New"

#### **Methods Updated:**
- ✅ `updateEnquiry()` - Now accepts new status values
- ✅ All error handling converted to AppError format

---

### **3. REPOSITORY UPDATES** (`Repositories/EnquiryRepository.js`)

#### **Methods Added:**
- ✅ `count(filter)` - Count enquiries with filter
- ✅ `create(data)` - Create new enquiry document

#### **Search Enhanced:**
- Added `industry` field to search filter
- Search now works on: company name, contact person, email, industry

---

### **4. CONTROLLER UPDATES** (`Controllers/EnquiryController.js`)

#### **Endpoints Added:**
- ✅ `GET /api/admin/enquiries/stats` - Dashboard statistics

#### **Features Updated:**
- Changed default pagination limit: 10 → 50 items
- Updated CSV export to include all new fields (14 columns total)
- All error handling uses `next(error)` pattern

---

### **5. HR CONTROLLER REWRITE** (`Controllers/CompanyEnquires.HR.js`)

#### **Complete Rewrite:**
- ❌ Removed dependency on `RecruiterRegistration` model
- ✅ Now uses `EnquiryService` (proper service layer)
- ✅ Added AppError error handling
- ✅ Field names changed to camelCase

#### **Endpoints:**
```javascript
POST /api/hr/enquiries        → Public form submission (no auth)
GET  /api/hr/api/enquiries    → List enquiries with stats (auth required)
GET  /api/hr/api/enquiries/:id → Get enquiry details (auth required)
PUT  /api/hr/api/enquiries/:id → Update status/assignment (auth required)
```

---

### **6. VALIDATION SCHEMAS** (`Validations/admin.validation.js`)

#### **Schema Added: `enquiryCreateSchema`**

Complete validation for public form submission:

| Field | Type | Validation |
|-------|------|------------|
| companyName | String | 2-200 chars, required |
| companyWebsite | String | Valid URI, optional |
| companySize | String | Required |
| industry | String | Enum (16 options), required |
| contactPerson | String | 2-100 chars, required |
| email | String | Valid email, required |
| phoneNumber | String | 10-15 digits, required |
| numberOfPositions | Number | 1-10000, required |
| jobDesignation | String | 2-200 chars, required |
| experienceRequired | String | Required |
| servicesRequired | Array | Min 1 service, required |
| discussionPoints | String | Max 1000 chars, optional |
| privacyPolicyAccepted | Boolean | Must be true, required |

#### **Schema Updated: `enquiryUpdateSchema`**
- Status values: `New`, `Contacted`, `In Progress`
- Executive ID can now be null (for unassignment)

---

### **7. ROUTE UPDATES**

#### **Admin Routes** (`Routes/admin/enquiry.routes.js`)
```javascript
GET    /api/admin/enquiries/stats     → Dashboard statistics
GET    /api/admin/enquiries           → List enquiries (paginated)
GET    /api/admin/enquiries/export    → Export CSV
GET    /api/admin/enquiries/:id       → Get enquiry details
PUT    /api/admin/enquiries/:id       → Update status/assignment
POST   /api/admin/enquiries/:id/notes → Add follow-up note
```

**Permissions Required:** `companyEnquiries` module access

#### **HR Routes** (`Routes/Routes.HR.js`)
```javascript
// Public (no authentication)
POST   /api/hr/enquiries              → Submit company enquiry

// Protected (authentication required)
GET    /api/hr/api/enquiries          → List enquiries with stats
GET    /api/hr/api/enquiries/:id      → Get enquiry details
PUT    /api/hr/api/enquiries/:id      → Update enquiry status
```

---

## 📈 DASHBOARD STATISTICS

### **Available Metrics:**

```json
{
  "total": 245,          // All-time total enquiries
  "today": 18,           // Enquiries received today
  "thisWeek": 42,        // Enquiries this week (Sunday to today)
  "thisMonth": 102       // Enquiries this month
}
```

### **Calculation Logic:**
- **Today:** `createdAt >= start of today (00:00:00)`
- **This Week:** `createdAt >= start of current week (Sunday)`
- **This Month:** `createdAt >= first day of current month`

---

## 🔐 PERMISSIONS & ACCESS CONTROL

### **Sub-Admin Access:**

Sub-admins can access company enquiries if they have the `companyEnquiries` permission:

```javascript
{
  "page": "companyEnquiries",
  "access": true,
  "viewOnly": false,    // If true, can only view
  "editAccess": true    // If true, can update/add notes
}
```

### **Operations by Permission:**

| Operation | Requires |
|-----------|----------|
| View enquiry list | `companyEnquiries.access = true` |
| View enquiry details | `companyEnquiries.access = true` |
| Export CSV | `companyEnquiries.access = true` |
| Update status | `companyEnquiries.editAccess = true` |
| Assign executive | `companyEnquiries.editAccess = true` |
| Add notes | `companyEnquiries.editAccess = true` |

---

## 📝 API ENDPOINT REFERENCE

### **Admin Module**

#### 1. Get Dashboard Stats
```http
GET /api/admin/enquiries/stats
Authorization: Bearer <admin_token>

Response:
{
  "success": true,
  "message": "Enquiry statistics retrieved successfully",
  "data": {
    "stats": {
      "total": 245,
      "today": 18,
      "thisWeek": 42,
      "thisMonth": 102
    }
  }
}
```

#### 2. List Enquiries
```http
GET /api/admin/enquiries?page=1&limit=50&search=TechNova&status=New
Authorization: Bearer <admin_token>

Response:
{
  "success": true,
  "message": "Company enquiries retrieved successfully",
  "data": {
    "enquiries": [...],
    "total": 245,
    "page": 1,
    "limit": 50
  }
}
```

#### 3. Get Enquiry Details
```http
GET /api/admin/enquiries/:id
Authorization: Bearer <admin_token>

Response:
{
  "success": true,
  "message": "Company enquiry details retrieved successfully",
  "data": {
    "enquiry": {
      "_id": "60d5f484f8d2e123456789ab",
      "companyName": "TechNova Solutions",
      "companyWebsite": "https://technova.com",
      "companySize": "201-500 Employees",
      "industry": "IT",
      "contactPerson": "Rahul Sharma",
      "email": "rahul@technova.com",
      "phoneNumber": "+919876543210",
      "numberOfPositions": 5,
      "jobDesignation": "Software Developer",
      "experienceRequired": "2-5 Years",
      "servicesRequired": ["Permanent Staffing", "Campus Hiring"],
      "discussionPoints": "Looking for immediate joiners",
      "status": "New",
      "assignedExecutive": null,
      "notes": [],
      "createdAt": "2025-05-20T10:30:00.000Z"
    }
  }
}
```

#### 4. Update Enquiry Status
```http
PUT /api/admin/enquiries/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

Body:
{
  "status": "Contacted",
  "assignedExecutiveId": "60d5f484f8d2e123456789cd"
}

Response:
{
  "success": true,
  "message": "Company enquiry updated successfully",
  "data": {
    "enquiry": {...}
  }
}
```

#### 5. Add Follow-up Note
```http
POST /api/admin/enquiries/:id/notes
Authorization: Bearer <admin_token>
Content-Type: application/json

Body:
{
  "text": "Called the client, they want to schedule a meeting next week."
}

Response:
{
  "success": true,
  "message": "Follow-up note added successfully",
  "data": {
    "enquiry": {
      "notes": [
        {
          "_id": "...",
          "author": {
            "fullName": "Admin User",
            "email": "admin@hireedge.com"
          },
          "text": "Called the client...",
          "createdAt": "2025-05-20T14:30:00.000Z"
        }
      ]
    }
  }
}
```

#### 6. Export Enquiries CSV
```http
GET /api/admin/enquiries/export?status=New
Authorization: Bearer <admin_token>

Response: CSV file download with 14 columns
```

---

### **Public Form Submission**

#### Submit Company Enquiry
```http
POST /api/hr/enquiries
Content-Type: application/json

Body:
{
  "companyName": "TechNova Solutions",
  "companyWebsite": "https://technova.com",
  "companySize": "201-500 Employees",
  "industry": "IT",
  "contactPerson": "Rahul Sharma",
  "email": "rahul@technova.com",
  "phoneNumber": "+919876543210",
  "numberOfPositions": 5,
  "jobDesignation": "Software Developer",
  "experienceRequired": "2-5 Years",
  "servicesRequired": ["Permanent Staffing", "Campus Hiring"],
  "discussionPoints": "Please call between 11:00 AM to 1:00 PM on weekdays",
  "privacyPolicyAccepted": true
}

Response:
{
  "success": true,
  "message": "Company enquiry submitted successfully. Our team will contact you soon.",
  "data": {
    "enquiryId": "60d5f484f8d2e123456789ab"
  }
}
```

---

## 🎨 UI FIELD MAPPING

Based on your UI images, here's the complete field mapping:

| UI Label | Database Field | Type | Required |
|----------|----------------|------|----------|
| Company Name | companyName | String | ✅ |
| Company Website | companyWebsite | String | ❌ |
| Company Size | companySize | String | ✅ |
| Industry | industry | Enum | ✅ |
| Contact Person Name | contactPerson | String | ✅ |
| Business Email ID | email | String | ✅ |
| Phone Number | phoneNumber | String | ✅ |
| No. of Position to Hire | numberOfPositions | Number | ✅ |
| Job Designation / Role | jobDesignation | String | ✅ |
| Experience Required | experienceRequired | String | ✅ |
| Need Services In (checkboxes) | servicesRequired | Array | ✅ |
| Point of Discussion | discussionPoints | String | ❌ |
| Status | status | Enum | Auto |
| Enquiry Date | createdAt | Date | Auto |
| Assigned Executive | assignedExecutive | Ref | ❌ |

---

## 🏷️ STATUS WORKFLOW

```
New (Default)
  ↓
Contacted (After first contact)
  ↓
In Progress (Active discussion/negotiation)
```

**Status Badges (as per UI):**
- `New` → Blue badge
- `Contacted` → Green badge
- `In Progress` → Yellow badge

---

## 🔔 NOTIFICATIONS & AUDIT LOGS

### **Automated Actions:**

1. **Enquiry Submitted:**
   - ✅ Enquiry created with status "New"
   - ✅ No notification (public form)

2. **Status Updated:**
   - ✅ Audit log created
   - ✅ Action: `ENQUIRY_UPDATE`
   - ✅ Details: new status, assigned executive

3. **Executive Assigned:**
   - ✅ Audit log created
   - ✅ In-app notification sent to executive
   - ✅ Action: `ENQUIRY_UPDATE`

4. **Note Added:**
   - ✅ Audit log created
   - ✅ Action: `ENQUIRY_NOTE_ADDITION`
   - ✅ Details: note snippet (first 50 chars)

---

## 📊 CSV EXPORT FORMAT

The exported CSV includes all 14 key columns:

```csv
Enquiry ID,Company Name,Company Size,Industry,Contact Person,Email,Phone Number,Job Designation,Experience Required,Number of Positions,Services Required,Status,Assigned Executive,Created At
60d5f484...,TechNova Solutions,201-500 Employees,IT,Rahul Sharma,rahul@technova.com,+919876543210,Software Developer,2-5 Years,5,"Permanent Staffing, Campus Hiring",New,Unassigned,2025-05-20T10:30:00.000Z
```

---

## ⚠️ MIGRATION NOTES

### **Old Data Compatibility:**

Existing enquiries in the database will:
- ✅ Continue to work (backward compatible)
- ❌ Missing new fields will show as null/empty
- ✅ Can be manually updated to add missing fields

### **RecruiterRegistration Model:**

The old `RecruiterRegistration` model is now **DEPRECATED**. 

**Recommendation:**
1. Keep the model file for reference
2. Do NOT delete old data (may be needed for historical records)
3. All new enquiries will use `CompanyEnquiry` model

---

## ✅ FILES MODIFIED SUMMARY

| File | Type | Changes |
|------|------|---------|
| `Models/CompanyEnquiry.js` | Modified | Added 9 fields, updated status enum, added indexes |
| `Services/EnquiryService.js` | Modified | Added 2 methods, updated error handling |
| `Repositories/EnquiryRepository.js` | Modified | Added 2 methods, enhanced search |
| `Controllers/EnquiryController.js` | Modified | Added stats endpoint, updated CSV export |
| `Controllers/CompanyEnquires.HR.js` | Rewritten | Complete rewrite using service layer |
| `Validations/admin.validation.js` | Modified | Added enquiryCreateSchema, updated enquiryUpdateSchema |
| `Routes/admin/enquiry.routes.js` | Modified | Added stats endpoint |
| `Routes/Routes.HR.js` | Modified | Updated routes, added validation |

### **Files Created:**
- `COMPANY_ENQUIRY_UPDATE_SUMMARY.md` - This documentation

---

## 🚀 TESTING CHECKLIST

### **Public Form Submission:**
- [ ] Submit enquiry with all fields → Success
- [ ] Submit without privacy policy → Error 400
- [ ] Submit without services → Error 400
- [ ] Submit with invalid email → Error 400
- [ ] Submit with invalid phone → Error 400

### **Admin Operations:**
- [ ] Get dashboard stats → Shows correct counts
- [ ] List enquiries → Pagination works
- [ ] Search by company name → Results correct
- [ ] Filter by status → Only filtered status shown
- [ ] Export CSV → All 14 columns present
- [ ] Get enquiry details → All fields visible
- [ ] Update status to "Contacted" → Success
- [ ] Assign executive → Notification sent
- [ ] Add follow-up note → Note appears with author
- [ ] Try operations as sub-admin → Permission checks work

---

## 🎯 INTEGRATION WITH FRONTEND

### **Dashboard Stats Widget:**
```javascript
// API Call
GET /api/admin/enquiries/stats

// Display Format
Total Enquiries: 245 (All Time)
Today's Enquiries: 18 (Today)
This Month: 102 (May 2025)
This Week: 42 (12 May - 18 May 2025)
```

### **Enquiry List Table:**
```javascript
// Columns to Display
- S.No
- Company Name
- Contact Person
- Email
- Phone
- Positions
- Enquiry Date
- Status (with badge)
- Action (View/Edit icon)
```

### **Enquiry Detail View:**
Display all fields in organized sections:
1. **Contact Information** (company, person, email, phone)
2. **Company Details** (size, industry, website)
3. **Hiring Requirements** (positions, role, experience)
4. **Need Services In** (checkboxes display)
5. **Point of Discussion** (callback request)
6. **Status Management** (dropdown, assign executive)
7. **Follow-up Notes** (timeline view with author + date)

---

## 🔮 FUTURE ENHANCEMENTS

Potential improvements for future versions:

1. **Email Notifications:**
   - Send auto-reply to company after form submission
   - Notify admin when new enquiry is received
   - Send reminder for pending enquiries

2. **Advanced Filtering:**
   - Filter by industry
   - Filter by company size
   - Filter by number of positions
   - Filter by date range

3. **Analytics Dashboard:**
   - Enquiries by industry (pie chart)
   - Enquiries by status (bar chart)
   - Conversion rate tracking
   - Average response time

4. **Bulk Operations:**
   - Bulk status update
   - Bulk assignment
   - Bulk export selected enquiries

5. **Integration:**
   - CRM system integration
   - Email marketing integration
   - Auto-create job postings from enquiries

---

## 📞 SUPPORT

For any issues or questions about the Company Enquiry module:

1. Check this documentation first
2. Review the POSTMAN_TESTING_GUIDE.md
3. Check audit logs for tracking changes
4. Contact the backend development team

---

**Document Version:** 1.0  
**Last Updated:** January 2025  
**Status:** ✅ Implementation Complete

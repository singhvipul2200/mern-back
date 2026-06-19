# HireEdge — Student API Reference

**Base URL:** `http://localhost:5000/api`  
**Auth:** Add `Authorization: Bearer <token>` header to all protected routes.  
Token is received from login and should be saved as `studentToken` in localStorage.

---

## Authentication

### Send OTP
```
POST /auth/send-otp
```
**Body:**
```json
{ "email": "student@example.com" }
```
**Response:**
```json
{ "success": true, "message": "OTP sent successfully" }
```

---

### Sign Up
```
POST /auth/signup
```
**Body:**
```json
{
  "fullName": "Rahul Sharma",
  "email": "rahul@example.com",
  "password": "Pass@1234",
  "confirmPassword": "Pass@1234",
  "otp": "482910"
}
```
**Response:**
```json
{ "success": true, "message": "Student registered successfully", "user": { ... } }
```

---

### Login
```
POST /auth/login
```
**Body:**
```json
{ "email": "rahul@example.com", "password": "Pass@1234" }
```
**Response:**
```json
{
  "success": true,
  "token": "<jwt_token>",
  "user": {
    "_id": "...",
    "fullName": "Rahul Sharma",
    "email": "rahul@example.com",
    "accountType": "Student",
    "additionalDetails": { "_id": "...", "registrationNumber": "HE-2025-4821" }
  }
}
```
> Save `token` as `studentToken` and `user` as `studentUser` in localStorage.

---

## Student Onboarding (All Protected 🔒)

### Step 1 — Personal Details
```
POST /student/step1/personal
```
**Body:**
```json
{
  "dateOfBirth": "2000-05-15",
  "gender": "Male",
  "mobileNumber": "9876543210",
  "whatsappNumber": "9876543210",
  "nationality": "Indian",
  "maritalStatus": "Single",
  "languagesKnown": ["English", "Hindi"],
  "preferredCommunicationLanguage": "English",
  "currentAddress": {
    "state": "Maharashtra",
    "city": "Mumbai",
    "pincode": "400001",
    "fullAddress": "123 Main St"
  }
}
```
**Response:** `{ "success": true, "data": { ...updatedProfile } }`

---

### Step 2 — Education Details
```
POST /student/step2/education
```
**Body:**
```json
{
  "highestQualification": "Undergraduate",
  "collegeName": "ABC University",
  "collegeState": "Maharashtra",
  "branch": "Computer Science",
  "yearOfPassing": 2024
}
```
> `highestQualification` enum: `"10th"` `"12th"` `"Diploma"` `"Undergraduate"` `"Postgraduate"` `"Doctorate"`

---

### Step 3 — Professional Experience
```
POST /student/step3/experience
```
**Body:**
```json
{
  "currentEmploymentStatus": "Student",
  "hasProfessionalExperience": false,
  "totalWorkExperience": "Fresher"
}
```
> `currentEmploymentStatus` enum: `"Employed"` `"Unemployed"` `"Student"`  
> `totalWorkExperience` enum: `"Internship"` `"Fresher"` `"1 Years"` `"2 Years"` `"3 Years"` `"4+ Years"`

---

### Step 4 — Career Preferences
```
POST /student/step4/career
```
**Body:**
```json
{
  "preferredJobRoles": ["Software Engineer", "Backend Developer"],
  "candidateType": "Fresher",
  "workMode": "Hybrid",
  "preferredLocations": ["Bangalore", "Remote"],
  "willingToRelocate": "Yes",
  "preferredShift": "Day",
  "expectedSalaryCTC": 600000,
  "availabilityToJoin": "30 Days",
  "comfortableWithInternationalClients": true,
  "comfortableWithInternationalTimezone": false,
  "keySkills": ["JavaScript", "React", "Node.js"],
  "resumeLink": "https://drive.google.com/...",
  "githubProfile": "https://github.com/username",
  "linkedinProfile": "https://linkedin.com/in/username",
  "portfolioWebsite": "https://myportfolio.com"
}
```

---

### Submit Application
```
POST /student/submit
```
No body required. Marks profile as complete and sets `applicationStatus` to `"Under Review"`.

**Response:**
```json
{ "success": true, "message": "Application submitted" }
```

---

## Student Dashboard (All Protected 🔒)

### Get Profile
```
GET /student/profile
```
**Response:** Full `StudentDetails` object including all onboarding fields.

---

### Get Application Status
```
GET /student/application-status
```
**Response:**
```json
{
  "success": true,
  "data": {
    "applicationStatus": "Under Review",
    "recruiterComment": "",
    "registrationNumber": "HE-2025-4821",
    "membershipValidUntil": "2026-06-15T00:00:00.000Z",
    "accountStatus": "Active"
  }
}
```
> `applicationStatus` values: `"Pending"` `"Under Review"` `"Approved"` `"Rejected"`

---

### Get Applied Jobs
```
GET /student/applied-jobs
```
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "jobId": "...",
      "jobTitle": "Frontend Developer",
      "appliedOn": "2025-06-10T00:00:00.000Z",
      "status": "Applied",
      "feedbackFromRecruiter": ""
    }
  ]
}
```
> `status` values: `"Applied"` `"Under Review"` `"Shortlisted"` `"Interview Scheduled"` `"Rejected"`

---

### Change Password
```
PUT /student/change-password
```
**Body:**
```json
{ "currentPassword": "OldPass@123", "newPassword": "NewPass@456" }
```

---

## Job Listings (Public — No Auth Required)

### Get All Jobs
```
GET http://localhost:5000/hr/jobs
```
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "jobTitle": "Frontend Developer",
      "Department": "technical",
      "Location": "Bangalore, India",
      "EmploymentType": "fulltime",
      "ExperienceRequired": "2 - 4 Years",
      "TotalVacancies": 5,
      "JobDescription": "...",
      "SkillsRequired": ["React", "JavaScript"],
      "EligibilityCriteria": "...",
      "JobStatus": "Active",
      "PostedOn": "2025-06-01T00:00:00.000Z"
    }
  ]
}
```

### Get Job by ID
```
GET http://localhost:5000/hr/jobs/:id
```

---

## Error Responses

| Status | Meaning |
|--------|---------|
| `400` | Bad request / validation failed |
| `401` | Token missing or invalid — redirect to `/login` |
| `403` | Wrong role — not a Student account |
| `404` | Resource not found |
| `500` | Server error |

**Error shape:**
```json
{ "success": false, "message": "Reason here" }
```

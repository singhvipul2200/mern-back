# HireEdge Admin Portal System Architecture & Diagrams

This file contains the Entity-Relationship (ER) diagram, database relationship specifications, and API request flow diagrams in standard Mermaid format.

---

## 1. Entity-Relationship (ER) & Database Relationship Diagram

This diagram displays the database tables, fields, types, and primary-to-foreign key relationships.

```mermaid
erDiagram
    AdminUser {
        ObjectId id PK
        string fullName
        string email UK
        string password
        string mobileNumber
        string role "SUPER_ADMIN | SUB_ADMIN | SUPPORT_EXECUTIVE"
        string status "Active | Inactive"
        date lastLogin
        string refreshToken
        date createdAt
        date updatedAt
    }

    SubAdminDetail {
        ObjectId id PK
        ObjectId adminUser FK "Ref: AdminUser"
        array accessControl "Matrix of page permissions"
        date expiryDate
        ObjectId createdBy FK "Ref: AdminUser"
        date createdAt
        date updatedAt
    }

    StudentSignup {
        ObjectId id PK
        string fullName
        string email UK
        string password
        string accountType "Student"
        ObjectId additionalDetails FK "Ref: StudentDetails"
        date createdAt
    }

    StudentDetails {
        ObjectId id PK
        ObjectId student FK "Ref: StudentSignup"
        date dateOfBirth
        string gender
        string mobileNumber
        string applicationStatus "Pending | Under Review | Approved | Rejected"
        string recruiterComment
        string registrationNumber UK
        date registrationDate
        date membershipValidUntil
        string accountStatus "Active | Expired | Disabled"
        array appliedJobs
        boolean profileCompleted
        date createdAt
    }

    CandidateReview {
        ObjectId id PK
        ObjectId candidate FK "Ref: StudentSignup"
        ObjectId reviewedBy FK "Ref: AdminUser"
        string status "APPROVED | REJECTED"
        string comments
        date reviewedAt
        date createdAt
    }

    Payment {
        ObjectId id PK
        ObjectId candidate FK "Ref: StudentSignup"
        number amount
        string transactionId UK
        string paymentStatus "PENDING | SUCCESS | FAILED | REFUNDED"
        string refundReason
        ObjectId verifiedBy FK "Ref: AdminUser"
        date verifiedAt
        date createdAt
    }

    CompanyEnquiry {
        ObjectId id PK
        string companyName
        string contactPerson
        string email
        string mobileNumber
        string status "NEW | IN_PROGRESS | CONVERTED | CLOSED"
        ObjectId assignedExecutive FK "Ref: AdminUser"
        array notes "Nested author references and text"
        date createdAt
    }

    Job {
        ObjectId id PK
        string jobTitle
        string department
        string location
        string employmentType "fulltime | parttime | internship"
        string experienceRequired
        integer totalVacancies
        integer totalClientCompanies
        string jobDescription
        array skillsRequired
        string eligibilityCriteria
        ObjectId postedBy FK "Ref: AdminUser"
        string status "DRAFT | PUBLISHED | CLOSED | ARCHIVED"
        integer applicationCount
        boolean isDeleted
        date createdAt
    }

    AdminAuditLog {
        ObjectId id PK
        ObjectId actorId FK "Ref: AdminUser"
        string actorEmail
        string action
        string module
        ObjectId targetId
        object details
        string ipAddress
        date createdAt
    }

    AdminNotification {
        ObjectId id PK
        ObjectId recipient FK "Ref: AdminUser or StudentSignup"
        string recipientModel "AdminUser | StudentSignup"
        string title
        string message
        string channel "Email | SMS | In-App"
        string status "PENDING | SENT | FAILED"
        boolean isRead
        date sentAt
    }

    AdminUser ||--o| SubAdminDetail : "defines access for"
    AdminUser ||--o[ createdBy ] SubAdminDetail : "creates"
    AdminUser ||--o[ verifiedBy ] Payment : "verifies"
    AdminUser ||--o[ assignedExecutive ] CompanyEnquiry : "assigned to"
    AdminUser ||--o[ reviewedBy ] CandidateReview : "reviews candidate"
    AdminUser ||--o[ postedBy ] Job : "creates"
    AdminUser ||--o[ actorId ] AdminAuditLog : "generates logs"
    
    StudentSignup ||--|| StudentDetails : "owns profile details"
    StudentSignup ||--o| CandidateReview : "subject of review"
    StudentSignup ||--o| Payment : "submits"
```

---

## 2. API Request Processing & Authentication Flow Diagram

This diagram displays the order of execution when an API call reaches the Admin Portal Backend.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Client / Admin App
    participant Express as Express (app.js)
    participant RateLimiter as Rate Limiter / Security
    participant AuthM as authMiddleware (JWT Check)
    participant RBACM as rbacMiddleware (Role Check)
    participant PermM as permissionMiddleware (Granular page-level check)
    participant JoiM as Joi validationMiddleware (Input Sanitization)
    participant Controller as Controller
    participant Service as Service Layer
    participant Repo as Repository Layer
    participant DB as MongoDB Atlas

    Admin->>Express: HTTP Request (e.g. PUT /api/admin/candidates/approve/123)
    Express->>RateLimiter: Checks request limit
    RateLimiter-->>Express: Allowed
    Express->>AuthM: Verifies Access Token in cookie/header
    AuthM-->>Express: Decoded user info attached (req.user)
    Express->>RBACM: Checks user role (SUPER_ADMIN / SUB_ADMIN)
    RBACM-->>Express: Role matches restrictions
    Express->>PermM: Inspects page matrix (checks 'accountReviewStatus' write rights)
    PermM-->>Express: Permission matrix matches
    Express->>JoiM: Validates payload body/query Joi schema
    JoiM-->>Express: Payload sanitized
    Express->>Controller: Invokes candidate controller method
    Controller->>Service: Invokes candidateService.approveCandidate()
    Service->>Repo: Triggers database updates
    Repo->>DB: Executes Mongo commands
    DB-->>Repo: Saved Document Returned
    Repo-->>Service: Mongoose Model Returned
    Note over Service: 1. Dispatches AuditLog entry<br/>2. Triggers Notification dispatches
    Service-->>Controller: Business Result Returned
    Controller-->>Admin: Standard JSON Response: { success: true, message: "...", data: {...} }
```

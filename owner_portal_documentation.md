# Detailing Center SaaS - Owner Portal Technical Documentation & Flow Guides

This document provides a comprehensive technical overview and flow guides for the **Owner Portal** in the Detailing Center SaaS application. It details the multi-tenant architecture, state management, database schema, route structures, and full end-to-end operation pipelines.

---

## Table of Contents
1. [System Architecture & Multi-Tenancy](#1-system-architecture--multi-tenancy)
2. [Database Schema (Prisma Models)](#2-database-schema-prisma-models)
3. [Authentication & Session Flow](#3-authentication--session-flow)
4. [Owner Portal Modules & Sub-Route Details](#4-owner-portal-modules--sub-route-details)
5. [End-to-End Operational Flow Diagrams](#5-end-to-end-operational-flow-diagrams)

---

## 1. System Architecture & Multi-Tenancy

The application is structured as a **Multi-Tenant Software-as-a-Service (SaaS)** platform where each detailing center represents a separate `Company` (the tenant).

*   **Frontend**: Built with **Next.js** using the App Router. The Owner Portal pages are grouped under the path [frontend/src/app/owner](file:///d:/Car/frontend/src/app/owner).
*   **Backend**: Node.js Express API. Route handlers check permissions and inject the active tenant identifier.
*   **Database**: PostgreSQL managed via **Prisma ORM**.
*   **Tenant Isolation**: Security is enforced at the database query level. Every API route request requires a valid JWT that contains a `companyId`. DB reads/writes are scoped using `{ where: { companyId: req.companyId } }` to prevent cross-tenant data leaks.

---

## 2. Database Schema (Prisma Models)

The following tables defined in [backend/prisma/schema.prisma](file:///d:/Car/backend/prisma/schema.prisma) govern the core business logic of the Owner Portal:

```mermaid
erDiagram
    Company ||--o{ User : "has"
    Company ||--o{ Customer : "manages"
    Company ||--o{ Vehicle : "registers"
    Company ||--o{ JobCard : "tracks"
    Company ||--o{ Employee : "employs"
    Company ||--o{ Service : "catalogs"
    Company ||--o{ Invoice : "bills"
    Company ||--o{ Booking : "reserves"
    Company ||--o{ Subscription : "subscribes"
    Company ||--o{ EmployeeRequest : "receives"
    
    User ||--o| Customer : "links-to"
    User ||--o| Employee : "links-to"
    
    Customer ||--o{ Vehicle : "owns"
    Customer ||--o{ JobCard : "requests"
    Customer ||--o{ Booking : "books"
    
    Vehicle ||--o{ JobCard : "services"
    Vehicle ||--o{ Booking : "reserved-for"
    
    JobCard ||--o{ JobService : "includes"
    JobCard ||--o{ JobAssignment : "assigned-to"
    JobCard ||--o{ Photo : "document"
    JobCard ||--o| Invoice : "generates"
    
    Employee ||--o{ JobAssignment : "works-on"
```

### Key Models & Enums

1.  **`Role` Enum**:
    *   `SUPER_ADMIN`: Access to global platform stats, logs, and subscription management.
    *   `COMPANY_OWNER`: Full administrative access to their specific detailing company (Owner Portal).
    *   `EMPLOYEE`: Restrictive access to jobs assigned to them (Employee Portal).
    *   `CUSTOMER`: Access to book services and view vehicle service history (Customer Portal).
2.  **`Company`**: Represents the tenant block. All master items (Vehicles, Customers, Invoices, Job Cards) must reference a specific `companyId`.
3.  **`User`**: Core account model storing credentials, profile details, role, and the reference to `companyId`.
4.  **`EmployeeRequest`**: Holds self-registration requests from technicians waiting to join a company, subject to owner approval.

---

## 3. Authentication & Session Flow

The login, session persistence, and API tenancy scoping are handled as follows:

```mermaid
sequenceDiagram
    autonumber
    actor Owner as Company Owner
    participant Client as Next.js App
    participant API as Express Server
    participant DB as Database

    Owner->>Client: Enters credentials on /login
    Client->>API: POST /api/auth/login
    API->>DB: Query User by email
    DB-->>API: Return User & Company context
    API->>API: Generate Access Token (15m) & Refresh Token (7d)
    API-->>Client: Send Tokens + User Profile
    Client->>Client: Save tokens in LocalStorage
    Client->>Client: Redirect to /owner dashboard
    
    Note over Client,API: Every subsequent request has Bearer token attached
    Client->>API: GET /api/jobs/today (Headers: Authorization: Bearer <token>)
    API->>API: Authenticate middleware checks & decodes token
    API->>API: Inject req.user & req.companyId
    API->>DB: Query JobCards WHERE companyId = req.companyId
    DB-->>API: Return data
    API-->>Client: Send 200 OK + Jobs list
```

### Auto-Token Refresh Pipeline
On the frontend, the Axios interceptor in [frontend/src/lib/api.ts](file:///d:/Car/frontend/src/lib/api.ts) listens to response failures. If an API call fails with status `401 Unauthorized`:
1.  It catches the error and blocks outgoing requests.
2.  It sends a `POST /api/auth/refresh` request containing the `refreshToken` stored in `localStorage`.
3.  On success, it updates `localStorage` with the new `accessToken`, updates the authorization headers, and retries the original failed request.
4.  If the refresh request fails or no `refreshToken` exists, it clears storage and redirects the user to `/login`.

---

## 4. Owner Portal Modules & Sub-Route Details

The owner portal is built inside dynamic Next.js routes. Below is the file-by-file breakdown of what each sub-route accomplishes and how it communicates with the server.

### 4.1 Dashboard
*   **File Route**: [frontend/src/app/owner/page.tsx](file:///d:/Car/frontend/src/app/owner/page.tsx)
*   **Key Operations**:
    *   Fetches real-time status summary for today via `jobsAPI.getToday()` and recent customers list via `customersAPI.getAll({ limit: 6 })`.
    *   Displays KPI cards for total today's jobs, in progress count, completed jobs, pending count, active customer count, and total revenue collected.
    *   Displays a weekly jobs volume bar chart using **Recharts** based on weekly mockup metrics.
    *   Displays a detailed table containing active jobs for today (Job Number, Customer Name, Vehicle, Services Count, and Status Badge).

### 4.2 Bookings Management
*   **File Route**: [frontend/src/app/owner/bookings/page.tsx](file:///d:/Car/frontend/src/app/owner/bookings/page.tsx)
*   **Key Operations**:
    *   Loads all reservations from `bookingsAPI.getAll()` with search and status filters.
    *   **Confirm Booking**: Changes status to `CONFIRMED` using `bookingsAPI.updateStatus(id, 'CONFIRMED')`.
    *   **Cancel Booking**: Changes status to `CANCELLED` using `bookingsAPI.updateStatus(id, 'CANCELLED')`.
    *   **Create Job Link**: Confirmed bookings display an direct link pointing to `/owner/jobs` to generate a job card.

### 4.3 Job Cards Management
*   **List & Create Page**: [frontend/src/app/owner/jobs/page.tsx](file:///d:/Car/frontend/src/app/owner/jobs/page.tsx)
    *   Lists all company job cards in a table.
    *   Allows filter scoping by status and text searches (job number, customer, vehicle plate number).
    *   **Create Job Card**: Opens a modal prompting for:
        *   *Customer* (fetches top 100).
        *   *Vehicle* (automatically loads vehicles belonging to the selected customer).
        *   *Services* (multi-select catalog).
        *   *Technicians* (multi-select employees).
        *   *Priority & Estimated Completion Date*.
        *   *Notes*.
    *   Submitting calls `jobsAPI.create(...)` which is processed as a transaction in the backend controller [jobs.controller.js](file:///d:/Car/backend/src/controllers/jobs.controller.js): generates a serial job number (`JOB-YYMM-XXXX`), links requested service items, and creates mechanic assignments.
*   **Detail & Progress Page**: [frontend/src/app/owner/jobs/[id]/page.tsx](file:///d:/Car/frontend/src/app/owner/jobs/[id]/page.tsx)
    *   Displays progress through a sequence stage tracker (`StepProgress` component).
    *   Allows the owner to advance job state: **Start Job** (`IN_PROGRESS`), **Mark Complete** (`COMPLETED`), **Put On Hold** (`ON_HOLD`), and **Cancel**.
    *   **Photo Documentation**: Contains drag-and-drop file upload modules to upload and tag photos as `BEFORE` (pre-service detailing check) and `AFTER` (post-detailing showroom check). Calls `jobsAPI.uploadPhotos()`.

### 4.4 Invoice Management
*   **File Route**: [frontend/src/app/owner/invoices/page.tsx](file:///d:/Car/frontend/src/app/owner/invoices/page.tsx)
*   **Key Operations**:
    *   Displays financial collection widgets (Collected, Pending, Overdue amounts) derived from loaded invoice totals.
    *   Lists auto-generated invoices resulting from completed jobs.
    *   **Mark Paid**: Instantly records payment for outstanding `SENT` invoices using `invoicesAPI.updateStatus(id, { status: 'PAID', paidAmount: total })`. This runs [invoices.controller.js](file:///d:/Car/backend/src/controllers/invoices.controller.js) update method to stamp `paidAt` date and total paid fields in database.

### 4.5 Employee Request Approvals
*   **File Route**: [frontend/src/app/owner/employee-requests/page.tsx](file:///d:/Car/frontend/src/app/owner/employee-requests/page.tsx)
*   **Key Operations**:
    *   Presents tabs to view `PENDING`, `APPROVED`, or `REJECTED` requests of technicians trying to link themselves to this company.
    *   **Approve Request**: Calls `employeesAPI.approveRequest(id)`. The server copies credentials from the `EmployeeRequest` table, creates a new `User` record with role `EMPLOYEE`, registers their profile in the `Employee` table, and sets request status to `APPROVED`.
    *   **Reject Request**: Opens a modal to capture an optional reason and calls `employeesAPI.rejectRequest(id, reason)` to update status to `REJECTED`.

### 4.6 Service Catalog
*   **File Route**: [frontend/src/app/owner/services/page.tsx](file:///d:/Car/frontend/src/app/owner/services/page.tsx)
    *   Lists detailing packages available at this location (e.g. Interior Detailing, Ceramic Coatings, Paint Protection Film).
    *   Provides full CRUD modal controls.
    *   **Seed Defaults**: Owners of new detailing outlets can click "Seed Defaults" to pre-populate standard services and prices via `servicesAPI.seedDefaults()`.

### 4.7 Live Job Tracking (Kanban Board)
*   **File Route**: [frontend/src/app/owner/live-tracking/page.tsx](file:///d:/Car/frontend/src/app/owner/live-tracking/page.tsx)
    *   Renders an interactive Kanban flow board mapping jobs across columns: *Pending*, *In Progress*, *Completed*, and *On Hold*.
    *   **Automated Refresh**: Initiates a 30-second interval polling mechanism to fetch updated statuses and layout changes automatically.

### 4.8 Analytics Reports
*   **File Route**: [frontend/src/app/owner/reports/page.tsx](file:///d:/Car/frontend/src/app/owner/reports/page.tsx)
    *   Generates business metrics charts (Monthly revenue trends via AreaChart, top-performing services breakdown via horizontal BarChart).
    *   Calculates service revenue breakdown and total market share percentage.

### 4.9 Gallery
*   **File Route**: [frontend/src/app/owner/gallery/page.tsx](file:///d:/Car/frontend/src/app/owner/gallery/page.tsx)
    *   Aggregates photos from completed jobs. Contains toggle switches to inspect `BEFORE` and `AFTER` photos.
    *   Renders thumbnail list with hover details; clicking thumbnails opens a full-screen image lightbox.

### 4.10 Inventory Management
*   **File Route**: [frontend/src/app/owner/inventory/page.tsx](file:///d:/Car/frontend/src/app/owner/inventory/page.tsx)
    *   Tracks wash chemicals, supplies, and tools (e.g., shampoo bottles, microfiber cloths).
    *   Presents progress metrics on stock counts vs. reorder thresholds. Highlights a low-stock alert block when items fall below safe levels.

### 4.11 Settings & Subscriptions
*   **File Route**: [frontend/src/app/owner/settings/page.tsx](file:///d:/Car/frontend/src/app/owner/settings/page.tsx)
    *   **Profile Form**: Updates detailing center details (Name, Address, Phone, Website, and Logo).
    *   **Notification Toggles**: Sets email, text, or WhatsApp alerts preferences for bookings and low inventory.
    *   **Subscriptions Info**: Details active subscription tiers, user thresholds, and subscription renewals.

---

## 5. End-to-End Operational Flow Diagrams

### 5.1 Booking to Job Card to Invoice Lifecycle Flow

This sequence traces a vehicle detail job from booking to payment registration:

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    actor Owner as Company Owner
    participant API as Express Server
    participant DB as Database

    Customer->>API: Submits booking reservation (Customer Portal)
    API->>DB: Create Booking (status: PENDING)
    
    Owner->>API: Clicks "Confirm" on Booking (Owner Portal)
    API->>DB: Update Booking (status: CONFIRMED)
    
    Owner->>API: POST /api/jobs (Creates Job Card for booking)
    API->>DB: Read Services & Calculate total amount
    API->>DB: Transaction: Create JobCard, link JobServices, insert JobAssignments
    DB-->>Owner: Job card generated (status: PENDING)
    
    Owner->>API: Upload BEFORE photos
    API->>DB: Save Photos in Photo table (type: BEFORE)
    
    Owner->>API: PATCH /status (Starts the job)
    API->>DB: Update JobCard (status: IN_PROGRESS)
    
    Owner->>API: Upload AFTER photos & updates status to COMPLETED
    API->>DB: Save Photos (type: AFTER), Update JobCard (status: COMPLETED, actualCompletion: now)
    
    Note over Owner,API: Invoice Generation
    Owner->>API: POST /api/invoices (Generates billing invoice)
    API->>DB: Create Invoice (status: SENT, subtotal, totalAmount)
    
    Owner->>API: Receives cash/online payment & clicks "Mark Paid"
    API->>DB: Update Invoice (status: PAID, paidAt: now, paidAmount)
```

---

### 5.2 Employee Self-Registration & Approval Flow

This flow describes how technicians request to join the detailing company, and how the owner registers them:

```mermaid
sequenceDiagram
    autonumber
    actor Tech as Technician / Employee
    actor Owner as Company Owner
    participant API as Express Server
    participant DB as Database

    Tech->>API: Search companies by name query
    API->>DB: Search ACTIVE companies
    DB-->>Tech: Return matching results
    Tech->>API: Submit register-employee form
    API->>DB: Create EmployeeRequest (status: PENDING)
    API->>DB: Create Notification for Owner
    API-->>Tech: Return "Pending Approval" message
    
    Owner->>API: Fetch pending employee join requests
    API->>DB: Query EmployeeRequests WHERE status = PENDING
    DB-->>Owner: Return list
    
    alt Approved by Owner
        Owner->>API: Approve employee request
        API->>DB: Transaction: Create User (role: EMPLOYEE), Create Employee profile, Set request to APPROVED
        API-->>Owner: Returns success
        Note over Tech: Technician can now login to Employee Portal
    else Rejected by Owner
        Owner->>API: Reject request (with rejection reason details)
        API->>DB: Update EmployeeRequest (status: REJECTED, rejectedReason: reason)
        API-->>Owner: Returns request rejected
    end
```

---

### 5.3 Multi-Tenant Access Control & Scoping

This flow details how the server blocks unauthorized calls and isolates data between different detailing centers:

```mermaid
sequenceDiagram
    autonumber
    actor Owner1 as Detailing Shop 1 Owner
    actor Owner2 as Detailing Shop 2 Owner
    participant Auth as Auth Middleware
    participant Controller as Jobs Controller
    participant DB as Database

    Owner1->>Auth: Request GET /api/jobs (Token: Shop 1 Owner JWT)
    Auth->>Auth: Decode token. Extract companyId = "shop_1"
    Auth->>Controller: Forward req.user & req.companyId = "shop_1"
    Controller->>DB: prisma.jobCard.findMany({ where: { companyId: "shop_1" } })
    DB-->>Controller: Returns jobs for Shop 1 only
    Controller-->>Owner1: Send 200 OK with Shop 1 Job list

    Owner2->>Auth: Request GET /api/jobs (Token: Shop 2 Owner JWT)
    Auth->>Auth: Decode token. Extract companyId = "shop_2"
    Auth->>Controller: Forward req.user & req.companyId = "shop_2"
    Controller->>DB: prisma.jobCard.findMany({ where: { companyId: "shop_2" } })
    DB-->>Controller: Returns jobs for Shop 2 only
    Controller-->>Owner2: Send 200 OK with Shop 2 Job list

    Note over Owner1,Auth: Requesting details for a job of another company
    Owner1->>Auth: Request GET /api/jobs/job_from_shop2 (Token: Shop 1 Owner JWT)
    Auth->>Auth: Decode token. Extract companyId = "shop_1"
    Auth->>Controller: Forward request
    Controller->>DB: prisma.jobCard.findFirst({ where: { id: "job_from_shop2", companyId: "shop_1" } })
    DB-->>Controller: Return NULL (does not match companyId "shop_1")
    Controller-->>Owner1: Send 404 Not Found error (Data isolated successfully)
```

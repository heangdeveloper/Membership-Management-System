# Product Requirements Document: Membership Management System (MMS)

| | |
|---|---|
| **Client** | Riverside Sports Club, Phnom Penh (1 site, 25 staff, about 2,300 members) |
| **Source** | Client brief 4, dated 11 Dec 2026, contact NENG CHANNA |
| **Product** | Membership Management System (MMS), a web app for staff |
| **Status** | Draft 1 for review with the client |
| **Hard date** | Launch before the client's new-year promotion |

How to read this document: every requirement is marked **Client** (stated in the brief) or **Proposed** (we added it, and the client must confirm). Priorities use MoSCoW: **Must**, **Should**, **Could**, **Won't (now)**.

---

## 1. Background and problem

Riverside Sports Club runs a gym, a swimming pool and tennis courts. Members pay a monthly or a yearly fee. Today the club uses a paper card and a spreadsheet, so staff often do not know who has paid.

The MMS replaces the card and the spreadsheet with one system that shows, at any moment, who is a member, what they have paid for, whether they may enter, and what they have booked.

## 2. Goals and success measures

| # | Goal | How we will know (proposed targets, to confirm with the client) |
|---|---|---|
| G1 | Staff always know if a member has paid | 100% of members have a plan, a paid-until date and a status in the system |
| G2 | Faster entrance | Check-in answered in under 2 seconds |
| G3 | Fewer lapses | Expiry reminders sent to every member before the plan ends |
| G4 | Reliable money records | Every payment has a receipt, and daily totals match the cash drawer |
| G5 | Controlled capacity | No class or court booking goes over its limit |
| G6 | Ready for launch | Live before the new-year promotion |

## 3. Scope

**In scope (version 1):** members and family, plans and pricing, freeze, check-in, bookings, payments and reminders, reports, staff roles and permissions, discounts and promotions (needed for the new-year promotion).

**Out of scope for now:** a member mobile app (the client is "not sure we need one now"), online self-payment by members, access-control hardware integration beyond one scanner, accounting-software integration, multi-branch roll-out (the data model allows it, the first release is one site).

## 4. Users and roles

| Role | Who | What they do |
|---|---|---|
| **Admin** | Club manager or owner | Sets up plans, prices, promos, rooms and staff accounts. Sees all income. Approves freezes. Can override and refund. |
| **Front Desk** | Reception staff | Registers members, takes payments, applies capped discounts, handles check-in problems, reviews their own shift report. |
| **Coach** | Class and court staff | Sees class rosters, marks attendance, checks members in and out for their classes. |
| **Member** | Club member (no login in version 1) | Shows a QR code at the entrance. Is booked and reminded by staff. Gets a login only if a mobile app is approved later. |

Authorization is always enforced on the server. Hiding a button in the screen is a convenience only and never the security control.

## 5. Requirement modules

Priority: **M** Must, **S** Should, **C** Could, **W** Won't now.

### 5.1 Members

| ID | Requirement | Source | Priority |
|---|---|---|---|
| MEM-1 | Register a member with name, phone, email, date of birth and photo | Client | M |
| MEM-2 | Family membership: one main member and linked family members, family limit set by the plan | Client | M |
| MEM-3 | Member profile showing plan, status, paid-until date, family, payment history | Proposed | M |
| MEM-4 | Search and filter members by name, ID, phone, plan, status | Proposed | M |
| MEM-5 | Import the existing spreadsheet (Excel) to load about 2,300 members | Proposed | M |
| MEM-6 | Edit and delete members with an audit trail | Proposed | S |
| MEM-7 | Member ID and printable member card with QR code | Proposed | S |

### 5.2 Membership plans

| ID | Requirement | Source | Priority |
|---|---|---|---|
| PLN-1 | Silver, Gold and Platinum plans with different prices | Client | M |
| PLN-2 | Monthly or yearly payment for each plan | Client | M |
| PLN-3 | Freeze a membership when a member travels | Client | M |
| PLN-4 | Freeze rules: maximum days per plan, request by staff, approval by Admin, expiry date extended by the frozen days | Proposed | M |
| PLN-5 | What each plan includes (gym, pool, courts, classes) shown as access entitlements | Proposed | M |
| PLN-6 | Turn a plan on or off without deleting it; a plan in use cannot be deleted | Proposed | S |
| PLN-7 | Discounts and promo codes: plan promos, annual-payment discount, external or checkout discounts (corporate, student, referral, bank partner) | Proposed | M (new-year promotion) |
| PLN-8 | Promo status: Active, Scheduled, Expired, Exhausted, Paused, with usage limits and dates | Proposed | S |
| PLN-9 | Cap on the discount Front Desk may give, with Admin override | Proposed | S |

### 5.3 Check-in

| ID | Requirement | Source | Priority |
|---|---|---|---|
| CHK-1 | Member scans a QR code at the entrance | Client | M |
| CHK-2 | Staff see at once if the membership is active (allowed or denied, with the reason) | Client | M |
| CHK-3 | Live list of who is inside the club now | Proposed | S |
| CHK-4 | Staff override of a denied entry, with a reason, written to the audit log | Proposed | S |
| CHK-5 | Check-out so that daily visit counts and "inside now" are correct | Proposed | C |
| CHK-6 | Frozen, expired and unpaid members are denied with a clear message | Proposed | M |

### 5.4 Bookings

| ID | Requirement | Source | Priority |
|---|---|---|---|
| BKG-1 | Book tennis courts | Client | M |
| BKG-2 | Book fitness classes | Client | M |
| BKG-3 | Limit the number of people in a class | Client | M |
| BKG-4 | Create, edit, cancel classes; recurring schedule; room and coach assigned | Proposed | M |
| BKG-5 | Waiting list when a class is full | Proposed | C |
| BKG-6 | Class roster, attendance and no-show marking by the coach | Proposed | S |
| BKG-7 | Notify booked members when a class is cancelled or a coach is substituted | Proposed | S |

### 5.5 Payments

| ID | Requirement | Source | Priority |
|---|---|---|---|
| PAY-1 | Record payments at the front desk | Client | M |
| PAY-2 | Payment types: KHQR, Cash, Card, Bank Transfer | Proposed | M |
| PAY-3 | Receipt for every payment, with a unique number | Proposed | M |
| PAY-4 | Remind members before their plan expires (SMS, email or Telegram, channel to confirm) | Client | M |
| PAY-5 | Renewal at the front desk from the member profile | Proposed | M |
| PAY-6 | Refund by authorised staff, with a reason | Proposed | S |
| PAY-7 | Shift report so each front-desk user can reconcile their own takings | Proposed | S |

### 5.6 Reports

| ID | Requirement | Source | Priority |
|---|---|---|---|
| RPT-1 | Active and expired members | Client | M |
| RPT-2 | Income per month | Client | M |
| RPT-3 | How many people visit each day | Client | M |
| RPT-4 | Income by plan and by payment method | Proposed | S |
| RPT-5 | Export every report to Excel | Proposed | S |
| RPT-6 | Dashboard with today's visits, receipts, expiring-soon members | Proposed | S |

### 5.7 Platform

| ID | Requirement | Source | Priority |
|---|---|---|---|
| PLT-1 | Staff accounts with the three roles and an Admin-editable permission matrix | Proposed | M |
| PLT-2 | Audit log of who changed what and when | Proposed | S |
| PLT-3 | Khmer and English interface | Proposed | S |
| PLT-4 | Light and dark theme, works on a desktop, tablet and phone browser | Proposed | C |
| PLT-5 | Member mobile app | Client (asked, not sure) | W |

## 6. Permission matrix

Default permissions. Admin can change the Front Desk and Coach columns. The Admin column is locked so nobody can lock themselves out. ✔ allowed, ✖ not allowed.

| Permission | Admin | Front Desk | Coach |
|---|:-:|:-:|:-:|
| View dashboard | ✔ | ✔ | ✔ |
| Onboard members and take checkout payment | ✔ | ✔ | ✖ |
| Apply a checkout discount (capped) | ✔ | ✔ | ✖ |
| Override the discount cap | ✔ | ✖ | ✖ |
| Edit members and family links | ✔ | ✔ | ✖ |
| Delete members | ✔ | ✖ | ✖ |
| Import members from Excel | ✔ | ✖ | ✖ |
| View the full Members list | ✔ | ✖ | ✖ |
| Submit a freeze request (Admin can switch this on for Front Desk) | ✔ | ✖ | ✖ |
| Approve or reject a freeze | ✔ | ✖ | ✖ |
| Override a member status (extend, suspend, reinstate) | ✔ | ✖ | ✖ |
| Check in or out by card or QR | ✔ | ✖ | ✔ |
| View the live "inside now" monitor | ✔ | ✖ | ✔ |
| Override a denied entry | ✔ | ✖ | ✖ |
| Create, cancel and substitute classes | ✔ | ✖ | ✖ |
| Book a member into a class or court | ✔ | ✔ | ✖ |
| View rosters and capacity | ✔ | ✖ | ✔ |
| Mark attendance and no-shows | ✔ | ✖ | ✔ |
| Refund a payment | ✔ | ✔ | ✖ |
| View own shift receipts | ✔ | ✔ | ✖ |
| View all receipts and income | ✔ | ✖ | ✖ |
| Manage plans and prices | ✔ | ✖ | ✖ |
| Create and edit promos and discounts | ✔ | ✖ | ✖ |
| Manage club, branches and rooms | ✔ | ✖ | ✖ |
| Manage staff users and permissions | ✔ | ✖ | ✖ |

Rules that go with the matrix:

- At least one active Admin must always exist. The last active Admin cannot be disabled or deleted, and nobody can delete their own account.
- A plan that has members or promos cannot be deleted.
- Every refund, override, freeze decision and permission change is written to the audit log.

## 7. Key flows

### 7.1 Join and pay (diagram 1)

```mermaid
flowchart TD
    A[Visitor arrives at front desk] --> B[Front Desk registers member: details + photo]
    B --> C{Family plan?}
    C -- Yes --> D[Add family members under the main member]
    C -- No --> E[Choose plan]
    D --> E
    E --> F[Choose monthly or yearly]
    F --> G[Apply promo code or checkout discount]
    G --> H{Discount within the desk cap?}
    H -- No --> I[Admin approves or override]
    H -- Yes --> J[Take payment: KHQR / Cash / Card / Bank transfer]
    I --> J
    J --> K[Receipt printed or sent]
    K --> L[Member status = Active, paid-until date set]
    L --> M[QR code / member card issued]
```

### 7.2 Entrance check-in (diagram 2)

```mermaid
sequenceDiagram
    participant M as Member
    participant S as Scanner
    participant API as MMS server
    participant F as Staff screen
    M->>S: Show QR code
    S->>API: Send member ID
    API->>API: Check status, paid-until date, freeze
    alt Active
        API-->>S: Allowed
        API-->>F: Green: name, photo, plan, expiry
    else Expired, frozen or unpaid
        API-->>S: Denied
        API-->>F: Red: reason, option for staff override
    end
    API->>API: Write visit record (counts toward daily visits)
```

### 7.3 Membership life cycle (diagram 3)

```mermaid
stateDiagram-v2
    [*] --> Active: first payment
    Active --> ExpiringSoon: plan ends within N days
    ExpiringSoon --> Active: renewed
    ExpiringSoon --> Expired: not renewed
    Active --> FreezeRequested: staff submits request
    FreezeRequested --> Frozen: Admin approves
    FreezeRequested --> Active: Admin rejects
    Frozen --> Active: freeze ends, expiry date extended
    Expired --> Active: renewed
    Expired --> [*]: closed after grace period (to confirm)
```

### 7.4 Main data (diagram 4)

```mermaid
erDiagram
    MEMBER ||--o{ MEMBER : "family link"
    MEMBER }o--|| PLAN : "is on"
    MEMBER ||--o{ PAYMENT : makes
    PAYMENT }o--o| PROMO : "may use"
    MEMBER ||--o{ FREEZE : requests
    MEMBER ||--o{ VISIT : "checks in"
    MEMBER ||--o{ BOOKING : holds
    CLASS ||--o{ BOOKING : "has seats"
    ROOM ||--o{ CLASS : hosts
    STAFF_USER ||--o{ PAYMENT : records
    STAFF_USER ||--o{ AUDIT_LOG : writes
```

## 8. Non-functional requirements

| Area | Requirement |
|---|---|
| Performance | Check-in answer in under 2 seconds. Lists of 2,300 members load and search without delay. |
| Availability | Works during opening hours. A short offline fallback for the entrance is an open question (Q8). |
| Security | Server-side permission checks on every action. Passwords stored hashed. Sessions expire. All changes audited. |
| Privacy | Member photos and phone numbers visible only to roles that need them. Backups encrypted. |
| Usability | Front Desk can register and charge a new member in under 3 minutes. Khmer and English. |
| Data | Import of the existing spreadsheet with a duplicate check. Daily backup. |
| Compatibility | Current Chrome, Edge and Safari on desktop, tablet and phone. |

## 9. Delivery and launch

The client wants to launch before the new-year promotion, and the brief is dated 11 Dec 2026. A phased release is proposed:

| Phase | Content | Why first |
|---|---|---|
| 1 (launch) | Members, plans, payments and receipts, promos, check-in, active and expired report, income report, staff roles | Fixes "we don't know who has paid" and supports the promotion |
| 2 | Bookings and classes, freeze approval, reminders, daily visit report | Needs room and class data from the club |
| 3 | Waiting list, exports polish, member mobile app (if the client decides yes) | Nice to have |

Phasing is a proposal. The client decides what must be live on the first day (Q6).

## 10. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Very short time before the new-year promotion | Scope cannot all fit | Phase 1 as above, confirm date early |
| Spreadsheet data is dirty or duplicated | Wrong statuses on day one | Import with a check list, review before go-live |
| Scanner hardware not decided | Check-in cannot start | Decide QR reader early (Q1) |
| Internet outage at the entrance | Queue at the door | Decide offline rule (Q8) |
| Staff resist the change from paper | Low use | Short training, Khmer interface, one-page guides |

## 11. Open questions for the client

| # | Question | Why it matters |
|---|---|---|
| Q1 | Check-in is a QR code. Where does the member keep it (phone screen, printed card, both)? Which scanner will you use, and do you want a turnstile or only a staff screen? | Decides hardware and whether members need any login |
| Q2 | Exact plan prices for Silver, Gold and Platinum, monthly and yearly, and what each plan includes (gym, pool, courts, classes)? Is Family a plan, or an add-on to any plan? | Needed to set up plans and the family rules |
| Q3 | Which payments do you accept at the desk (KHQR, cash, card, bank transfer)? Do you need receipts printed, sent, or both? | Payment screen and receipt design |
| Q4 | How should members be reminded before expiry (SMS, email, Telegram), how many days before, and who pays for the messages? | Reminders are a Client requirement but the channel is open |
| Q5 | Freeze rules: maximum days, how many times a year, any fee, who approves? | Needed to build and test freeze |
| Q6 | What must be live on launch day, and what is the exact date of the new-year promotion? What is the promotion (percent off, free month, annual discount)? | Sets phase 1 scope and the promo rules |
| Q7 | Will you load the existing spreadsheet of about 2,300 members? Who cleans it, and what columns does it have? Do you have photos for existing members? | Biggest risk for the first day |
| Q8 | If the internet or the scanner fails at the entrance, what should staff do (let people in and record later, or hold the line)? | Offline design |
| Q9 | Tennis courts and classes: how many courts and rooms, opening hours, slot length, how far ahead can a member book, cancellation rules, and who may book (staff only, or members themselves)? | Booking rules and screens |
| Q10 | Do members need to see their own plan, expiry and bookings on their phone, or can staff do everything for now? What would a mobile app add that you need? | Decides if a member login or app is needed |
| Q11 | Who may give discounts and how large (the desk cap), and who may refund? | Permission matrix and discount cap |
| Q12 | What happens after a plan expires: grace period, late fee, how long before the member is closed? | Status rules and reports |
| Q13 | Is there one site only, or will more branches be added? How many staff accounts, and which of the 25 staff use the system? | Roles and licensing |
| Q14 | Which reports do managers want weekly, and in what format (screen, Excel, PDF)? | Report scope |
| Q15 | Data privacy: how long do you keep member photos and visit records, and who may see them? | Retention and access rules |

## 12. Glossary

| Term | Meaning |
|---|---|
| Member | A person with a membership, paying monthly or yearly |
| Main member | The paying person on a family membership |
| Freeze | A pause of the membership while the member travels; the end date moves by the frozen days |
| Exhausted promo | A promo whose usage limit is used up |
| Shift report | The takings of one front-desk user for one shift |
| KHQR | The Cambodian QR payment standard |

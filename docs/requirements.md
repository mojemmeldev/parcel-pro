# ParcelPro — Requirements

**Source:** Client brief v1.0 + client decisions (Open Questions & Decisions).  
**Status:** Phase 1 baseline (documentation only).

## 1. Functional Requirements

### 1.1 Public Website (Visitor)
| ID | Requirement | Priority |
|---|---|---|
| FR-PUB-01 | Public pages: Home, About, Branches, Tracking, Delivery Fee Calculator. Home includes service intro, active branch coverage, and quick Tracking ID search. | Must |
| FR-PUB-02 | Branch list and map (Leaflet + OpenStreetMap) showing active branches; searchable/filterable by basic branch info. | Should |
| FR-PUB-03 | Fee calculator: input origin branch/district context, destination, weight (kg) and show delivery charge before booking. | Must |
| FR-PUB-04 | Public tracking by Tracking ID showing status, origin branch, destination branch, current location, and tracking timeline. No private customer/staff/payment data. | Must |
| FR-PUB-05 | Customer password recovery (email required). | Must |

### 1.2 Customer
| ID | Requirement | Priority |
|---|---|---|
| FR-CUS-01 | Register/login with email+password and Google login (Better Auth). | Must |
| FR-CUS-02 | Profile: update name and phone number. Email change requires verification. | Must |
| FR-CUS-03 | Book parcel: select origin/destination active branches; enter sender/receiver details, category (document/normal parcel), description, weight, payment type (Prepaid/COD), product amount for COD; see cost before confirm; receive unique Tracking ID (`PCL-XXXXXX`). | Must |
| FR-CUS-04 | My parcels: list/search/filter own parcels and view tracking timeline/details. | Must |
| FR-CUS-05 | Pay prepaid bookings via SSLCommerz Hosted Checkout (sandbox). Retry unfinished/failed payments without creating duplicate booking. | Must |
| FR-CUS-06 | Cancel booking before origin operator receives parcel. | Must |
| FR-CUS-07 | Payment history and pending prepaid bookings. | Should |

### 1.3 Branch Operator
| ID | Requirement | Priority |
|---|---|---|
| FR-OPS-01 | Secure login for admin-created operator accounts (no public signup). | Must |
| FR-OPS-02 | Branch dashboard: counts for received, ready/in-transit context, arriving, out for delivery, delivered, failed, COD collected (assigned branch scope). | Must |
| FR-OPS-03 | Branch parcel list showing only parcels belonging to assigned branch; operational filters/views. | Must |
| FR-OPS-04 | Handle parcel actions (assigned branch only): receive at origin, send to destination, receive at destination, mark out for delivery, confirm delivery, record failed delivery with predefined reason, retry delivery. | Must |
| FR-OPS-05 | Record COD cash collected at delivery; delivery charge + product amount = total collectable. | Must |

### 1.4 Admin
| ID | Requirement | Priority |
|---|---|---|
| FR-ADM-01 | Dashboard totals: customers, operators, branches, parcels, in transit, delivered, failed deliveries, prepaid revenue, pending prepaid, COD collected. | Must |
| FR-ADM-02 | Branch management: add/edit/activate/inactivate branches (unique code). | Must |
| FR-ADM-03 | Operator management: create account, assign exactly one branch, change branch, suspend/reactivate. | Must |
| FR-ADM-04 | User management: search/filter by role/status; suspend/deactivate/reactivate. | Must |
| FR-ADM-05 | Parcel oversight: view/inspect all parcels; cancel eligible parcels before delivery. | Must |
| FR-ADM-06 | Payment monitoring: view all online payments and COD collected amounts/outcomes. | Must |

## 2. Business Rules (Summary)
- Dhaka pricing uses **Dhaka district**. If either end is outside Dhaka district, outside-Dhaka rate applies.
- Weight > 0 kg; partial kg rounded up; no volumetric weight.
- Prepaid = SSLCommerz online payment. COD = cash at delivery (delivery charge + product amount).
- No payment type change after booking.
- Customer cancel only before origin receives parcel. Cancelled/delivered parcels are immutable.
- Same-branch flow: `BOOKED → RECEIVED_AT_ORIGIN → OUT_FOR_DELIVERY → DELIVERED`.
- Failed delivery requires predefined reason; retry allowed; no return-to-sender in Phase 1.
- Tracking/payment history immutable.

## 3. Non-Functional Requirements
| ID | Requirement |
|---|---|
| NFR-SEC-01 | Server-side RBAC/permission checks on every protected action. |
| NFR-SEC-02 | Secrets/credentials never exposed to client; env vars + `.env.example` only. |
| NFR-SEC-03 | Suspended/inactive users lose access immediately, including existing sessions. |
| NFR-SEC-04 | Public tracking hides PII, addresses, staff identity, and payment details. |
| NFR-PAY-01 | Payment marked PAID only after backend SSLCommerz verification; reject altered/repeated notifications. |
| NFR-REL-01 | No duplicate parcels/tracking IDs/payments under concurrency. |
| NFR-PERF-01 | Public tracking and fee calculator respond within ~3 seconds on typical mobile connection. |
| NFR-TRACE-01 | Immutable parcel movement history and traceable payment records. |
| NFR-USE-01 | Simple UI for branch staff; responsive on mobile/tablet/desktop. |
| NFR-OPS-01 | Deployable online (cloud/VPS), separate dev/prod environments, regular backups. |
| NFR-I18N-01 | English for launch. |

## 4. Technical Constraints (Confirmed)
- Frontend: Next.js (App Router), TypeScript, Shadcn UI, Tailwind CSS.
- Backend: Node.js, Express.js, TypeScript, MongoDB Native Driver (**NO Mongoose**).
- Auth: Better Auth.
- Payment: SSLCommerz Hosted Checkout (sandbox initially).
- API: REST `/api/v1`, Zod validation, centralized error handling, consistent responses.
- Repo preference: pnpm monorepo (`apps/web`, `apps/api`, `packages/*`), preserve existing Git history.

## 5. Preliminary Data Entities (Not Final)
Collections (preliminary): `users`, `branches`, `parcels`, `tracking_histories`, `payments`.

- **branches:** `branchCode`, `name`, `address`, `district`, `area`, `phone`, `status`.
- **parcels:** `trackingId`, `customerId`, `sender`, `receiver`, `originBranchId`, `destinationBranchId`, `currentBranchId`, `category`, `description`, `weight`, `declaredValue`, `deliveryCharge`, `codAmount` (name TBD), `totalPayable`, `parcelStatus`, `paymentStatus`.
- **tracking_histories:** parcel reference, status/event, branch/location, actor ref, reason/note, timestamp (immutable).
- **payments:** parcel/customer reference, gateway tran ID, amount, method, status, gateway response/verification metadata, timestamps.
- **users:** auth/profile fields + role + account status + assigned branch (operator).

*Final schema/validation/indexes require approved design.*
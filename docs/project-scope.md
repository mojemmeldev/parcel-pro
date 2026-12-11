# ParcelPro — Project Scope

**Source:** Client brief v1.0 + client decisions (Dec 2026).  
**Status:** Phase 1 documentation baseline.

## 1. Project Summary
ParcelPro is a production-oriented online courier management platform for **Bangla Express Courier Ltd.** (Bangladesh). Phase 1 supports branch-to-branch parcel booking, operator handling, tracking, COD/prepaid payment handling, and role-based operations.

## 2. Goals / Success Measures
| Goal | Success measure |
|---|---|
| Reduce status-enquiry phone calls | ≥60% fewer calls within 3 months of launch |
| Move bookings online | ≥40% of bookings online within 6 months |
| Accurate COD accounting | Every COD amount recorded against parcel at delivery, visible same day |
| Live management visibility | Management can see parcel/branch/payment numbers anytime |
| Transparent tracking | Anyone with Tracking ID can see parcel status without calling |

## 3. Users (Phase 1)
| Role | Description |
|---|---|
| Visitor | Public website user (no account). |
| Customer | Registers, books parcels, pays/tracks/manages profile. |
| Branch Operator | Handles parcels for assigned branch only. |
| Admin | Manages users, branches, parcels, and payments. |

No additional roles in Phase 1.

## 4. In Scope (Phase 1)

### Public Website
- Home, About, Branches, Tracking, Delivery Fee Calculator.
- Active branch list and Leaflet/OpenStreetMap branch map (simple).
- Public tracking by Tracking ID (no private data).
- Delivery fee calculator (origin, destination, weight).
- Customer password recovery.

### Customer
- Register/login (email+password, Google login).
- Profile update (name, phone; email change requires verification).
- Book parcel (origin/destination active branches, sender/receiver details, category: document/normal parcel, description, weight, prepaid/COD, product amount for COD, cost before confirm).
- My parcels (list/search/filter/detail timeline).
- Prepaid payment via SSLCommerz Hosted Checkout (sandbox); retry unfinished/failed payment.
- Cancel booking before origin branch receives parcel.
- Payment history / pending prepaid bookings.

### Branch Operator
- Secure login (admin-created only).
- Branch dashboard summary.
- Branch parcel list (assigned-branch parcels only; operational views).
- Parcel actions: receive at origin, send to destination, receive at destination, out for delivery, deliver, fail with predefined reason, retry.
- Record COD cash collected at delivery.

### Admin
- Dashboard totals (customers, operators, branches, parcels, in-transit/delivered/failed, prepaid revenue/pending, COD collected).
- Branch management (create/edit/active-inactive).
- Operator management (create, assign one branch, reassign, suspend/reactivate).
- User management (search/filter by role/status, suspend/deactivate/reactivate).
- Parcel oversight (view all, inspect, cancel eligible parcels before delivery).
- Payment monitoring (online payments and COD collected amounts).

### Cross-Cutting
- RBAC enforced server-side.
- Unique Tracking ID (`PCL-XXXXXX`).
- Immutable tracking history.
- SSLCommerz backend payment verification before marking PAID.
- Responsive UI (mobile/tablet/desktop).

## 5. Out of Scope (Phase 1)
- Pickup service / pickup scheduling.
- Express delivery or advanced service types.
- Native mobile apps.
- SMS and parcel-update email notifications (password recovery email is required).
- Rider apps and live GPS tracking.
- Bulk/spreadsheet booking.
- Automated refunds and invoicing.
- Third-party courier/e-commerce integrations.
- Delivery route optimisation.
- Return-to-sender workflow.

## 6. Key Business Decisions (Confirmed)
- Delivery between registered active branches only.
- Dhaka district used for Dhaka pricing rule.
- Same-branch flow: `BOOKED → RECEIVED_AT_ORIGIN → OUT_FOR_DELIVERY → DELIVERED`.
- Failed delivery uses predefined reasons; retry allowed.
- No payment type change after booking.
- Suspended/inactive users lose access immediately (including existing sessions).

## 7. Constraints
- Frontend: Next.js (App Router), TypeScript, Shadcn UI, Tailwind CSS.
- Backend: Node.js, Express.js, TypeScript, MongoDB Native Driver (**NO Mongoose**).
- Auth: Better Auth.
- Payment: SSLCommerz Hosted Checkout (sandbox initially).
- Repo preference: pnpm monorepo (`apps/web`, `apps/api`, `packages/*`), preserve existing Git history (migration plan approval required).
- Documentation-first; no implementation before approval.

## 8. Deliverables
- Working deployed web app covering all Must items.
- Demo data (branches, operators, admin, customer).
- Source code with setup instructions.
- Short guide for Admin and branch operators.
- Evidence of main flow and security-rule testing.
- Walkthrough session before go-live.
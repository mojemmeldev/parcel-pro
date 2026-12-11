# ParcelPro — Open Questions & Decisions

**Project:** ParcelPro Courier Management System  
**Phase:** Phase 1  
**Status:** Decisions recorded (client-provided). Remaining items listed below.

## A. Business & Scope

1. **Business workflow:** Customer books a parcel, origin operator receives it, sends it to the destination branch, destination operator receives it and delivers it. **(Decided)**
2. **Pickup vs Drop-off:** No pickup service or pickup/drop-off selection feature. Customers book parcels online and submit parcels at the selected origin branch. **(Decided)**
3. **Parcel types:** Support documents and normal parcels. No express delivery or advanced service types. **(Decided)**
4. **Coverage:** Delivery between registered active branches. **(Decided)**
5. **Public tracking:** Show tracking ID, parcel status, origin branch, destination branch, current location and tracking timeline. Never show private customer information. **(Decided)**
6. **Estimated delivery:** Use a simple configurable estimated delivery time. **(Decided)**

## B. Parcel Lifecycle

7. **Parcel statuses:**
   - `BOOKED`
   - `RECEIVED_AT_ORIGIN`
   - `IN_TRANSIT`
   - `ARRIVED_AT_DESTINATION`
   - `OUT_FOR_DELIVERY`
   - `DELIVERED`
   - `DELIVERY_FAILED`
   - `CANCELLED`
   **(Decided)**
8. **Transition permissions:** Customer creates booking and cancels eligible bookings. Operators handle parcel receiving, sending, receiving at destination and delivery. Admin manages all parcels. **(Decided)**
9. **Cancellation:** Customer can cancel before the origin operator receives the parcel. **(Decided)**
10. **Admin cancellation:** Admin can cancel eligible parcels before delivery. **(Decided)**
11. **Same-branch delivery:** `BOOKED → RECEIVED_AT_ORIGIN → OUT_FOR_DELIVERY → DELIVERED`. **(Decided)**
12. **Failed delivery:** Operator can retry delivery. Return-to-sender is not included in Phase 1. **(Decided)**
13. **Failure reasons:** Use predefined reasons: Recipient unavailable, Wrong address, Recipient refused, Phone unreachable, Other. **(Decided)**

## C. Pricing & Payment

14. **Dhaka definition:** Use Dhaka district initially. **(Decided)**
15. **Outside-Dhaka pricing:** If either origin or destination is outside Dhaka, use outside-Dhaka pricing. **(Decided)**
16. **Weight:** Numeric weight in kilograms. Weight must be greater than zero. No volumetric weight calculation. **(Decided)**
17. **COD amount:** Customer enters the product amount. Total COD collection = Delivery charge + Product amount. **(Decided)**
18. **Payment methods:** Prepaid through SSLCommerz and COD through cash collection at delivery. **(Decided)**
19. **Payment failure:** Keep the booking and allow customers to retry payment. **(Decided)**
20. **Payment type change:** Customers cannot change payment type after booking. **(Decided)**
21. **Refunds:** Manual refunds outside the application. Automated refunds are not included. **(Decided)**
22. **SSLCommerz:** Use Hosted Checkout and sandbox integration. **(Decided)**
23. **Payment verification:** Backend must verify successful transactions before marking payments as PAID. **(Decided)**

## D. Users & Access

24. **User roles:**
   - `CUSTOMER`: Booking, tracking, payments and profile management.
   - `OPERATOR`: Manage parcels belonging to assigned branch.
   - `ADMIN`: Manage users, branches, parcels and payments.
   **(Decided)**
25. **Additional roles:** No additional roles in Phase 1. **(Decided)**
26. **Account status:** `ACTIVE`, `SUSPENDED`, `INACTIVE`. **(Decided)**
27. **Admin management:** Initial Admin created through a secure setup process. Admin can create additional Admin accounts. **(Decided)**
28. **Customer profile:** Customers can update their name and phone number. Email changes require verification. **(Decided)**
29. **Operator branch change:** Admin can change an operator's assigned branch. Previous branch access must be revoked immediately. **(Decided)**

## E. Database Design

30. **Collections:** Use `users`, `branches`, `parcels`, `tracking_histories` and `payments`. Additional collections can be proposed if necessary. **(Decided, preliminary)**
31. **Branch fields:** `branchCode`, `name`, `address`, `district`, `area`, `phone`, `status`. **(Decided, preliminary)**
32. **Parcel fields:** `trackingId`, `customerId`, `sender`, `receiver`, `originBranchId`, `destinationBranchId`, `currentBranchId`, `category`, `description`, `weight`, `declaredValue`, `deliveryCharge`, `COD amount` (field name TBD), `totalPayable`, `parcelStatus`, `paymentStatus`. **(Decided, preliminary)**
33. **Tracking ID:** Use `PCL-XXXXXX` format. Example: `PCL-123445`. **(Decided)**
34. **Audit history:** Keep parcel tracking history immutable. Add audit logs for important Admin actions if necessary. **(Decided)**

## F. UI/UX

35. **Branding:** Use a clean, modern and professional courier management design. English language initially. **(Decided)**
36. **Public pages:** Home, About, Branches, Tracking and Delivery Fee Calculator. **(Decided)**
37. **Search/filter:** Search by tracking ID, status, date and branch where appropriate. **(Decided)**
38. **Notifications:** No SMS or parcel-update email notifications in Phase 1. Password recovery email is required. **(Decided)**
39. **Map:** Use Leaflet and OpenStreetMap for displaying branches. A simple branch list is also required. **(Decided)**

## G. Technical Decisions

40. **Database:** Approved. Use MongoDB Native Driver. Do not use Mongoose. **(Decided)**
41. **Authentication:** Use Better Auth with Next.js and Express.js. Backend must validate authentication and permissions for protected APIs. **(Decided)**
42. **Repository:** Prefer a pnpm monorepo with `apps/web`, `apps/api` and shared packages. Preserve existing Git history. **(Decided preference; migration plan needs approval)**
43. **Existing scaffold:** Keep useful existing code. Refactor the default template and migrate the Branch module to MongoDB Native Driver. **(Decided)**
44. **Environment:** Keep credentials in environment variables. Use `.env.example` and never commit real secrets. Rotate exposed database credentials. **(Decided)**
45. **API:** Use REST API with `/api/v1`, Zod validation, centralized error handling and consistent response formats. **(Decided)**
46. **Deployment:** Prepare for cloud/VPS deployment. Use separate development and production environments. **(Decided)**
47. **Testing:** Include basic unit, integration, API, authentication, authorization and end-to-end tests. **(Decided)**

## H. Acceptance Criteria

48. **Parcel journey:** Demonstrate booking, receiving, transit, destination receiving, delivery, failed delivery, retry and cancellation. **(Decided)**
49. **Suspended users:** Suspended or inactive users must immediately lose access to protected pages and APIs, including existing sessions. **(Decided)**
50. **Responsive design:** Support mobile, tablet and desktop screens using modern browsers. **(Decided)**

---

## Remaining Important Questions (need confirmation before design is finalized)

1. **Payment/parcel status enums:** Confirm `paymentStatus` values (e.g., `UNPAID`, `PENDING`, `PAID`, `FAILED`, `CANCELLED`) and how they interact with prepaid retry/cancel flows.
2. **Prepaid booking state:** When a prepaid booking is created but payment is not completed, is the parcel stored as `BOOKED` with pending payment? Can operators receive an unpaid prepaid parcel?
3. **COD product amount = 0?** Is `productAmount` allowed to be 0 (delivery-charge-only COD) or must it be > 0? Also confirm field naming (`productAmount`/`codAmount`/`totalCollectable`).
4. **Admin cancellation scope:** “Before delivery” — does this include `OUT_FOR_DELIVERY`? (Recommended: allow cancel only before out-for-delivery; confirm.)
5. **Failed-delivery final state:** After repeated failures, parcel remains `DELIVERY_FAILED` with retry possible (no return flow). Is there any manual closure/admin resolution in Phase 1?
6. **Tracking history schema:** Confirm fields (parcelId, status/event, branchId/location, actorId/actorRole, note/reason, timestamp). Public timeline must hide actor identity.
7. **Estimated delivery config:** Simple configurable value — global default (days) or per-route/branch? Where stored (env/config/DB)?
8. **Email for password recovery / verification:** Which provider will be used for required password-recovery email (and email-change verification)? This is needed even though parcel notifications are out of scope.
9. **Google OAuth credentials:** Who provides Google OAuth client credentials for dev/prod?
10. **SSLCommerz credentials/process:** Who provides sandbox credentials and confirms required checkout fields/callback URLs?
11. **Initial admin setup:** Preferred secure setup method (seed script with env-provided credentials vs one-time CLI). 
12. **Monorepo migration:** Current workspace has `api/` and `web/` (npm lockfiles, `web` has its own `.git`). Approve the migration plan to `apps/web`, `apps/api`, `packages/*` with pnpm while preserving useful code/history.
13. **Exposed DB credential:** `api/.env` currently contains a real MongoDB URI credential. `.gitignore` and `api/.env.example` were added during review, but the credential must still be rotated immediately (we will not commit secrets).
14. **Branch `status` values:** Confirm enum (`ACTIVE`/`INACTIVE`) and whether inactive branches are visible publicly/read-only in tracking history.

## Instructions

1. Review all 50 decisions.
2. Keep the application simple and suitable for a normal courier business.
3. Avoid unnecessary features and overengineering.
4. Update the Open Questions & Decisions document.
5. Identify any remaining important questions.
6. Update the project documentation accordingly.
7. Do not start implementation yet.
8. Wait for my approval before proceeding.
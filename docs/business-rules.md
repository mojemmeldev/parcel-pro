# ParcelPro — Business Rules

**Source:** Client brief v1.0 + client decisions (Open Questions & Decisions).  
**Status:** Confirmed baseline for Phase 1 documentation.

## 1. Delivery Charges
| Case | Charge |
|---|---:|
| Origin and destination both in Dhaka district, up to 1 kg | ৳60 |
| Either origin or destination is outside Dhaka district, up to 1 kg | ৳120 |
| Each extra kg above 1 kg | +৳20 |

- Weight is numeric (kg), must be **greater than 0**.
- A partial kilogram is charged as a **full kilogram**.
- No volumetric weight calculation in Phase 1.
- Pricing rules should be easy to update in future.

## 2. Payment Rules
- **Prepaid:** customer pays delivery charge online through SSLCommerz (Hosted Checkout, sandbox initially).
- **COD:** receiver pays cash at delivery. **Total COD collection = Delivery charge + Product amount** (product amount entered by customer).
- A COD delivery cannot be completed unless collected cash is recorded and is **not less than the amount due**.
- If prepaid payment fails or customer closes payment page, booking remains and customer can retry payment later (no duplicate booking).
- A parcel that is already paid must not be charged again.
- Payment is marked **PAID** only after backend verification/confirmation with SSLCommerz (not just browser return).
- System must reject altered or repeated payment notifications.
- Customers cannot change payment type after booking.
- Automated refunds are out of scope; refunds (if any) are manual outside the application.

## 3. Cancellation Rules
- Customer can cancel only **before the origin operator receives the parcel**.
- Admin can cancel eligible parcels **before delivery** (exact status cutoff to be confirmed in state machine; see remaining questions).
- A **cancelled or delivered** parcel can never be changed again.

## 4. Accounts & Access
- Only customers can register publicly.
- Operators and Admins are never created through public signup.
- Initial Admin is created through a secure setup process; Admin can create additional Admin accounts.
- Roles (Phase 1): `CUSTOMER`, `OPERATOR`, `ADMIN`.
- Account statuses: `ACTIVE`, `SUSPENDED`, `INACTIVE`.
- Each operator belongs to **exactly one branch** and sees only that branch’s parcels.
- Admin can reassign an operator’s branch; previous branch access must be revoked immediately.
- Suspended/inactive users must immediately lose access to protected pages and APIs, including existing sessions.
- A user must never see/change another person’s data or access another role’s pages by URL manipulation.
- Customer can update name and phone number; email changes require verification.

## 5. Branch Rules
- Delivery is between registered **active** branches.
- Only active branches can be chosen for new bookings or operator assignment.
- Every branch has a unique `branchCode`.
- Branch fields (preliminary): `branchCode`, `name`, `address`, `district`, `area`, `phone`, `status`.

## 6. Parcel Journey / Status Rules
**Statuses:**
- `BOOKED`
- `RECEIVED_AT_ORIGIN`
- `IN_TRANSIT`
- `ARRIVED_AT_DESTINATION`
- `OUT_FOR_DELIVERY`
- `DELIVERED`
- `DELIVERY_FAILED`
- `CANCELLED`

**Standard flow:**
1. Customer books parcel online and receives unique Tracking ID (`PCL-XXXXXX`).
2. Customer submits parcel at selected origin branch.
3. Origin operator receives parcel (`RECEIVED_AT_ORIGIN`).
4. Origin operator sends to destination (`IN_TRANSIT`).
5. Destination operator receives (`ARRIVED_AT_DESTINATION`).
6. Destination operator marks out for delivery (`OUT_FOR_DELIVERY`).
7. Delivered (`DELIVERED`) or failed (`DELIVERY_FAILED`) with reason; failed deliveries can be retried.

**Same-branch flow:** `BOOKED → RECEIVED_AT_ORIGIN → OUT_FOR_DELIVERY → DELIVERED`.

**Transition permissions (high-level):**
- Customer: create booking; cancel eligible booking.
- Operator: receive/send/receive-at-destination/out-for-delivery/deliver/fail/retry for parcels belonging to assigned branch.
- Admin: manage all parcels (including eligible cancellations).

**Failure reasons (predefined):** Recipient unavailable, Wrong address, Recipient refused, Phone unreachable, Other.
- Failed delivery must record a reason.
- Retry is allowed; return-to-sender is not included in Phase 1.

## 7. Tracking & Privacy
- Public tracking shows: Tracking ID, parcel status, origin branch, destination branch, current location, and tracking timeline.
- Public tracking must never show: customer phone numbers, email addresses, street addresses, staff identities, or payment details.
- Tracking history is immutable (never edited/deleted). Each movement should record time, place/branch, status/event, and actor reference (actor identity hidden from public).

## 8. Data / Audit Rules
- Tracking ID is unique (`PCL-XXXXXX`, e.g., `PCL-123445`).
- No duplicate parcels, tracking numbers, or payments under concurrency.
- Parcel movement history is immutable.
- Payment records must be traceable; management can see all online payments and outcomes.
- Audit logs for important Admin actions may be added where necessary (simple, Phase 1-safe).
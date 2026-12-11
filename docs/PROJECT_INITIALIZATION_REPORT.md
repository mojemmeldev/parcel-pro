# PROJECT_INITIALIZATION_REPORT.md

## 1. Project Overview
- **Project:** ParcelPro — Online Courier Management Platform
- **Client:** Bangla Express Courier Ltd. (fictional, training)
- **Phase:** Phase 1 (responsive web app)
- **Status:** Documentation baseline updated after client brief + decision review. **No implementation started.**

## 2. Inputs Reviewed
- Client brief: `C:\Users\User\Downloads\ParcelPro-Client-Project-Brief.pdf` (ParcelPro Client Project Brief v1.0, Dec 2026).
- Workspace scaffold: `api/` (Express+TS, Mongoose-based Branch module), `web/` (Next.js App Router scaffold).
- Client decisions: 50-point Open Questions & Decisions response (recorded in `docs/open-questions.md`).

## 3. Confirmed Baseline
- **Stack:** Next.js App Router + TS + Shadcn UI + Tailwind; Node/Express/TS + MongoDB Native Driver (NO Mongoose); Better Auth; SSLCommerz Hosted Checkout (sandbox first).
- **Roles:** Visitor, Customer, Operator, Admin (no other roles in Phase 1).
- **Core flow:** Customer books online → submits at origin branch → origin receives → in transit → destination receives → out for delivery → delivered/failed (retry allowed). Same-branch: `BOOKED → RECEIVED_AT_ORIGIN → OUT_FOR_DELIVERY → DELIVERED`.
- **Rules:** Dhaka district pricing rule; prepaid/ COD; no payment-type change; cancel before origin receive (customer); admin cancel eligible before delivery; immutable tracking/payment history; public tracking hides private data.
- **Docs:** see `docs/project-scope.md`, `docs/requirements.md`, `docs/business-rules.md`, `docs/open-questions.md`.

## 4. Current Workspace Findings (reviewed)
- `api/` uses **Mongoose** (`mongoose` dependency + Mongoose connection/model/service). This conflicts with the approved MongoDB Native Driver (NO Mongoose) decision. Existing Branch module is reference-only and must be migrated during the approved backend refactor.
- `web/` is a Next.js App Router scaffold (no Shadcn/Better Auth setup). Default template content was reduced to a neutral ParcelPro placeholder (no feature implementation).
- Root is not a git repo; `web/` contains its own `.git` repo. This conflicts with the preferred monorepo migration plan and needs an approved migration approach.
- `api/.env` contains a real MongoDB credential. **Rotation is still required.** `.env` is not removed (local use), but `.gitignore` and `.env.example` were added to reduce accidental commit risk.
- No new dependencies were installed and no DB collections were created during this review pass.

## 5. Approved Decisions (high level)
- Use MongoDB Native Driver (no Mongoose).
- Use Better Auth with Next.js + Express; backend validates auth/permissions.
- REST `/api/v1`, Zod validation, centralized error handling, consistent responses.
- Prefer pnpm monorepo (`apps/web`, `apps/api`, `packages/*`) preserving existing Git history (migration plan approval needed).
- Keep useful scaffold code; refactor template and migrate Branch module.
- Leaflet + OpenStreetMap for branch map; simple branch list.

## 6. Review Corrections Applied (this pass)
- Added `.gitignore` (root), `api/.gitignore`, and `api/.env.example`; documented that real secrets must not be committed.
- Cleaned `api/tsconfig.json` (removed commented duplicate config).
- Improved API scaffold safety/consistency: env defaults, DB URL guard, create-branch returns `201`, typo/message cleanup, and explicit notes that Mongoose is temporary (conflicts with approved decision).
- Aligned Branch scaffold with decided field `status` (`ACTIVE`/`INACTIVE`) in interface/model (still Mongoose-based; migration still required).
- Replaced default web template/metadata with a neutral ParcelPro placeholder and updated `web/README.md`.
- Marked `api/process.md` as historical/non-authoritative.

## 7. Remaining Important Questions (before design/implementation)
See `docs/open-questions.md` → “Remaining Important Questions”. Key items:
1. Payment/parcel status enums and prepaid-unpaid booking behavior.
2. Admin cancellation cutoff relative to `OUT_FOR_DELIVERY`.
3. Failed-delivery closure rule (retry only, no return flow).
4. Tracking-history schema (actor/location fields) while keeping public privacy.
5. Estimated-delivery config location (global default).
6. Email provider for password recovery / email verification.
7. Google OAuth + SSLCommerz sandbox credentials/process owners.
8. Initial Admin secure setup method.
9. Monorepo migration plan (preserve `web/.git` history) and npm/pnpm transition.
10. Confirm exposed DB credential rotation (credential still present locally in `api/.env`; not rotated by this review).

## 8. Recommended Next Steps (documentation-first)
1. Confirm remaining important questions.
2. Produce approved architecture plan (auth boundary, DB/native-driver pattern, module boundaries).
3. Produce ERD + collection/index/validation design (preliminary, for approval).
4. Produce parcel state-machine spec (transitions, permissions, API actions).
5. Produce milestone plan and test/acceptance checklist.
6. After approval: migrate repo structure/scaffold safely, then implement Phase 1 Must features.

*No feature implementation, dependency installation, or DB collection creation performed.*
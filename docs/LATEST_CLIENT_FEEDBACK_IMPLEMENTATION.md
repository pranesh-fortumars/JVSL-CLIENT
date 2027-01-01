# JVLSD-FD — Latest Client Feedback Implementation

## 1. 20% → 10% Discount Reference Audit & Corrections

| File | Previous Text | Updated Text | Status |
|---|---|---|---|
| `src/components/Navbar.tsx` | `Scan & Save 20%` | `Scan & Save 10%` | Corrected |
| `src/components/Footer.tsx` | `Scan & Save 20%` | `Scan & Save 10%` | Corrected |
| `src/pages/HomePage.tsx` | `20% Introductory offer` | `10% Introductory offer` | Corrected |
| `src/pages/LoginPage.tsx` | `"Scan to Save 20% on App!"` | `"Scan to Save 10% on App!"` | Corrected |
| `src/pages/TermsPage.tsx` | `20% Monthly Volume Privilege Discount` (₹100+ / ₹50 cap) | `10% Monthly Volume Privilege Discount` (₹500 first, ₹250 subsequent, ₹100 cap) | Corrected |

## 2. Automatic Customer Information Confirmation (`SurveyPage.tsx`)
- Added a compact **Verified Profile & Address Prefilled** confirmation card at the top of Step 1 when `customer_name`, `mobile`, `address_line`, and `postal_code` are already available, with a one-click **Confirm & Continue →** action to advance to Step 2 without repetitive entry.

## 3. Verification
- `npx tsc --noEmit`: Passed (exit code `0`).
- `npm run build` & live browser E2E: Not executed in this session.

# JVLSD-CLIENT Project Audit

## Tech Stack
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Backend / Auth / DB:** Firebase Authentication, Cloud Firestore (`src/lib/firebase.ts`, `src/lib/firestoreService.ts`)
- **Routing:** `src/lib/router.ts` (hash-compatible SPA routing)

## Active Routes & Modules
- **Public:** `/`, `/about`, `/shakhwala`, `/fresh-daily`, `/order`, `/scan`, `/welcome`, `/survey`, `/bites` (Coming Soon), `/contact`, `/privacy`, `/terms`
- **Customer Portal:** `/login`, `/account` (Orders, Subscriptions, Family Hub, 18+ KYC, Family Finance Dialogue)
- **Operations & Admin ERP:** `/admin/login`, `/admin`, `/admin-erp` (`AdminPage.tsx` + `AdminOpsSuite.tsx`)
- **Deferred / Hidden:** `/super-app` (hidden from public Navbar), `RecipeBasketBuilder` (gated off in `OrderPage.tsx`)

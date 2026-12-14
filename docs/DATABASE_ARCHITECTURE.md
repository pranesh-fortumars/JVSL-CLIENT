# JVLSD Database Architecture (Cloud Firestore)

Authoritative Database: **Google Cloud Firestore** (`src/lib/firestoreService.ts`)

## Core Collections
- `profiles`: Customer, family member, support staff, and admin/superadmin roles.
- `products`: Vegetables, Fruits, and Official Amul Dairy SKUs with pricing and availability.
- `orders`: Express Stock & Morning Harvest orders, items, cut preferences, and delivery status.
- `survey_submissions`: 12-section household procurement survey (backward-compatible optional fields).
- `enquiries`: Customer & society enquiries.
- `system_config`: Admin-only feature toggles (Condition 1, Condition 2, Subscription Scheme).

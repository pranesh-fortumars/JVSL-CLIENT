# JVLSD-FD — Technical Inspection: Catalogue, Customer Profile & Single-Upload Excel Management

**Reference Sources:**
- Uploaded Client Excel Workbook (`Sheet1`, `Sheet2`, `Sheet3`)
- Existing Codebase: `src/data/seasonalProduce.ts`, `src/pages/OrderPage.tsx`, `src/pages/AccountPage.tsx`, `src/pages/AdminPage.tsx`, `src/lib/firestoreService.ts`

---

## 1. Existing Catalogue Inspection & Excel Mapping

- **Excel Workbook Scope:**
  - `Sheet1`: 45 vegetables with nutritional/medical advisories (e.g., Spinach, Red Palak, Fenugreek).
  - `Sheet2`: 45 vegetables (rows 26–70), 47 fruits (rows 74–120), and Milk preferences (`Shakti`, `Taaza`, `Toned`, `Ultratoned`) with Gujarati/Hindi names, seasonal tags (`12 Mnths`, `Winter`, `Summer`, `Monsoon`), and available months.
  - `Sheet3`: 51 produce rows with embedded product images.
- **Product Forms:** Whole, cut/cleaned, prepared, and recipe-form products are supported in `SurveyPage.tsx` (`fresh_cut_preferences`, `recipe_pack_option`) and `OrderPage.tsx`, though not all 92 Excel produce items are seeded as commercial SKUs in `firestoreService.ts`.
- **Product Attributes:** Name, SKU/ID, category, subcategory, image, description, and seasonal classification exist; **sourcing/origin, nutritional/medical advisories, storage/care, and product-specific shelf-life** are **missing** from the product schema and require extension.

## 2. Catalogue Categories, Sorting & Filtering

- **Implemented:** Main categories (`vegetable`, `fruit`, `milk`), seasonal filters (`All`, `12 Months`, `Winter`, `Summer`, `Monsoon`), and search in `OrderPage.tsx` / `SurveyPage.tsx`.
- **Missing:** Form-based filters (`Whole` vs `Cut/Cleaned` vs `Recipe-Ready`), price sorting (low-to-high / high-to-low), alphabetical sorting, and custom display order.

## 3. Customer Profile Section — Detailed Audit

| Profile Field (Excel `Sheet2` / Client Req) | Codebase Reference | Displayed | Editable | Saved | Validated | Status / Action |
|---|---|---|---|---|---|---|
| Name, Mobile, Email | `AccountPage.tsx`, `SurveyPage.tsx` | Yes | Yes | Yes | Yes | Implemented |
| Address, City, State, PIN, DIGIPIN | `AccountPage.tsx`, `SurveyPage.tsx` | Yes | Yes | Yes | Yes | Implemented (uppercase normalized) |
| Preferred Language | `src/lib/i18n.tsx` | Yes | Yes | Yes | N/A | Implemented |
| Household Size & Composition | `AccountPage.tsx`, `SurveyPage.tsx` | Yes | Yes | Yes | Yes | Implemented (`Adults`, `Children`, `Teens`, `Elders`) |
| Customer Age & Gender | `AccountPage.tsx` | No | No | No | No | **Missing** — add optional profile fields |
| Per-Member Age & Gender (`Member 2..7`) | `AccountPage.tsx` | No | No | No | No | **Missing** — extend `household_profile` |
| Account Deactivation / Deletion | `AccountPage.tsx` | Yes | Yes | Yes | Yes | Implemented |

## 4. Excel-Based Single-Upload Product Management Assessment

- **Current Status:** **Not identified in source code.** `AdminPage.tsx` includes `BulkCustomersPanel` for customers, but there is **no** `.xlsx` single-upload product catalogue importer.
- **Recommended 8-Step Architecture:**
  1. **Download `.xlsx` Template** (standardized columns: `sku`, `name`, `category`, `subcategory`, `form`, `unit`, `price`, `mrp`, `season`, `description`, `origin`, `benefits`, `usage`, `storage`, `freshness_guidance`, `sort_order`, `active`).
  2. **Single Upload & Client-Side Parse** (using `xlsx` / SheetJS in an admin-only panel).
  3. **Automatic Validation** (required fields, duplicate SKU detection, valid categories/forms/prices).
  4. **Preview & Row-Level Error Report** (new vs update vs invalid counts + downloadable error CSV/XLSX).
  5. **Confirm & Batch Write** to Firestore (`products` collection, keyed by `sku`/`id`).
  6. **Import History & Rollback Snapshot** (`product_imports` audit log with timestamp, admin ID, counts).

## 5. Requirement Matrix

| Req ID | Client Requirement | Module | Status | Recommended Action |
|---|---|---|---|---|
| REQ-01 | 45 Veg + 47 Fruit Excel Catalogue Parity | `seasonalProduce.ts`, `firestoreService.ts` | Partially implemented | Seed missing Excel produce & add origin/nutrition/storage/shelf-life fields |
| REQ-02 | Whole / Cut / Prepared / Recipe Form Filtering | `OrderPage.tsx` | Partially implemented | Add form filter & price/alphabetical sorting |
| REQ-03 | Customer Profile (Age, Gender, Member 2..7) | `AccountPage.tsx` | Partially implemented | Add optional Age/Gender & member breakdown |
| REQ-04 | Single-Upload Excel (`.xlsx`) Product Manager | `AdminPage.tsx` | Not identified in source code | Build `BulkProductsPanel` with template, validation, preview & import history |

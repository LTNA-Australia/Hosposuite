# Hospitality Platform: Spec Index

The full plan for a hospitality platform: point of sale, kitchen, staff, stock, venue operations, functions, customers and insights, all in one login and one bill.

**The platform will run as its own company, separate from LTNA.** Its name isn't chosen yet, so these files call it "the platform". The Penpot designs still sit in the "LTNA Business Suite" project and can be renamed once there's a name.

_Last updated: 18 Dec 2026_

---

## 1. How it's organised

The platform has two ideas that work together:

- **Modules** are what the software does: POS, Staff, Stock, Operations and so on. Each module has its own file.
- **Areas** are where in the venue it's used: Admin, Kitchen, Bar, Bistro, Bottle shop, Functions, Front desk, Online. Venues rename, add and switch off areas to match their building. Every feature is tagged with the areas that use it.

Example: allergen warnings belong to the Food safety module, but they show up in the Bistro (on the till), the Kitchen (on the screen and docket), Online (on the menu) and Admin (where the allergen list is set up).

**venue-areas.md** explains areas in full and has the map of which area uses which feature.

---

## 2. Files

| File | Module | What's in it |
|---|---|---|
| **README.md** | Index | This page: files, decisions, phases |
| **venue-areas.md** | Areas | How venues set up Admin, Kitchen, Bar, Bistro and their own areas; the feature-by-area map |
| **pos-system.md** | POS | Staff login, ordering, tables and tabs, payments, kitchen screen, end of shift, online ordering, loyalty, bookings, hotel rooms, POS reports, devices |
| **food-safety-and-prep.md** | Kitchen safety and prep | Allergen management, food safety records (Standard 3.2.2A), prep lists and food labels |
| **operations.md** | Operations | Manager's log book, opening and closing checklists, liquor compliance, maintenance |
| **functions-events.md** | Functions | Enquiries, quotes, deposits, function sheets, bar tabs with limits, final bills |
| **money-handling.md** | Money | Tip sharing, floats, safe and banking, petty cash, fraud alerts |
| **customers-marketing.md** | Customers | Online gift vouchers, Google Business Profile sync, QR call waiter, waitlist texts, feedback after a visit |
| **insights.md** | Insights | Sales forecasts, menu performance, plain-language insights |
| **staff-management.md** | Staff | Rostering, clocking in, timesheets, requests, staff app, HR, training, document library |
| **stocktake.md** | Stock | Stock items, recipes, stocktakes, variance, waste, ordering and receiving |
| **integrations.md** | Integrations | Accounting (Xero, MYOB, QuickBooks), payroll export, booking platforms, delivery apps, open API |
| **company-side.md** | The company | Admin console, billing, support, hardware kits, status page, legal and security |
| **features.md** | Original master list | The first combined list from competitor research. Part B (payroll) lives here while payroll is on hold. |
| **ui_dashboard.md** | Design | Dashboard UI plan, design rules and Penpot boards |

---

## 3. Decisions so far

| Date | Decision |
|---|---|
| Dec 2026 | **Square** for card payments. Venues connect their own Square account; the platform never holds venue money. |
| Dec 2026 | **No card surcharges** (banned from 1 Oct 2026). Weekend and public holiday surcharges stay, applied whatever the payment method. |
| Dec 2026 | **Physical card readers**, no reliance on phone Tap to Pay. Two offers: handheld only, or full POS. |
| 18 Dec 2026 | **Own company.** The platform is its own business, not part of LTNA. |
| 18 Dec 2026 | **Accounting connects, it isn't replaced.** Venues keep Xero, MYOB, QuickBooks or similar, and the platform sends sales, payments, tips, vouchers and supplier bills into it. Bookkeeping, bank feeds and BAS are out of scope. |
| 18 Dec 2026 | **Payroll on hold.** Decide later. Until then, approved timesheets and tips export to the venue's payroll software. |
| 18 Dec 2026 | **Other POS and rostering systems are import-only.** Venues bring data across once; no ongoing links. |
| 18 Dec 2026 | **Delivery apps: Uber Eats and DoorDash.** Menulog closed in Australia on 26 Nov 2025. |
| Dec 2026 | **Design rules:** one surface level (no card on card), no colour badges (status is text and an icon), no em dashes, mostly neutral with orange as the accent, Inter, Lucide icons. |

---

## 4. Phases

| Phase | Focus |
|---|---|
| **P1** | MVP: POS, kitchen screen, Square payments, offline mode, areas, allergens on dockets, cash-up, Xero daily sales, basic reports, company admin console and billing |
| **P2** | Online ordering, gift vouchers, customers and loyalty, QR call waiter, Google profile sync, stock basics, safe and banking, fraud alerts, log book, MYOB and QuickBooks |
| **P3** | Staff: rostering, staff app, training, documents, tip sharing; bookings, waitlist, functions; liquor and food safety records, prep lists, maintenance; menu performance and insights; delivery apps |
| **P4** | Payroll (on hold, decision pending) |
| **P5** | Advanced: forecasting with weather and events, temperature sensors, open API, multi-venue groups, hotel extras |

Each module file tags every feature with its phase.

---

## 5. Build order at a glance

| Module | P1 | P2 | P3 | P5 |
|---|---|---|---|---|
| POS | Till, tables, payments, kitchen screen, end of shift | Online and QR ordering, loyalty | Bookings, delivery dispatch | Kiosk, hotel extras |
| Food safety and prep | Allergens on items, dockets and screens | Allergen menu online | Temperature and cleaning records, prep lists, labels | Wireless sensors |
| Operations | | Log book, checklists | Liquor registers, maintenance | |
| Functions | | | Full functions module | Online function booking |
| Money | Cash-up, floats | Safe, banking, fraud alerts | Tip sharing | |
| Customers | | Vouchers, Google sync, QR call waiter | Waitlist texts, feedback | |
| Insights | Basic reports | | Menu performance, weekly insights | Forecasts with weather and events |
| Staff | POS clock-in | | Roster, app, training, documents | |
| Stock | | Items, recipes, counts | Ordering, receiving | Transfers between venues |
| Integrations | Xero daily sales | MYOB, QuickBooks, timesheet export | Uber Eats, DoorDash, booking platforms | Open API |
| Company side | Admin console, billing, help centre, status page | Hardware kits | | |

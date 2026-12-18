# Platform: Features (original master list)

> **Note, 18 Dec 2026:** this was the first combined list. The module files in README.md (pos-system.md, staff-management.md, stocktake.md, venue-areas.md and the rest) are now the main specs. This file is kept for the competitor research and for Part B (payroll), which is on hold. The platform will run as its own company, separate from LTNA.

Combined feature list for the hospitality platform, in two parts:

- **Part A, POS & Staff Management:** the till, ordering, customers, rostering, time and attendance, staff app and HR.
- **Part B, Payroll (on hold):** payroll, super and paying staff through a payments partner. Bookkeeping, supplier bills and BAS were dropped: venues keep their own accounting software and the platform sends data into it (integrations.md).

_Last updated: 18 Dec 2026 (module files now the main specs; accounting connects instead of being replaced; payroll on hold; own company)_

---

## Phases (both parts)

| Phase | Focus |
|---|---|
| **P1** | MVP: POS, kitchen, card payments at the till, offline mode, web app menu sync |
| **P2** | Online ordering, customers, loyalty, stock basics |
| **P3** | Staff: rostering, onboarding, timesheets, staff app; timesheet export to the venue's payroll software |
| **P4** | Payroll with one-click payouts and super through a payments partner (on hold) |
| **P5** | Advanced/enterprise features (bookkeeping, bank feeds and BAS dropped) |

---

# PART A: POS & STAFF MANAGEMENT

## A1. Competitors covered

| Code | Product | What it is | Main strength |
|---|---|---|---|
| **HL** | H&L POS (Exceed POS + Sysnet back office) | Australian hospitality POS, est. 1987, ~2,400 venues (pubs, clubs, hotels, restaurants) | Deep venue control, clubs/memberships, pay at table, integrations |
| **HP** | HiPPOS (Stalione) | Cloud POS for restaurants and retail | Offline mode, multi-outlet, stock auto-reorder |
| **SI** | Shiji Infrasys POS | Enterprise cloud POS for hotels and F&B (Hyatt, Mandarin Oriental, Pan Pacific); 7,000+ sites | Hotel room-charge integration, multi-property, mobile/tableside ordering, works on any hardware |
| **WL** | Wageloch (+ Wageloch Mobile app) | Australian rostering, timesheets, award interpretation and payroll export | Award compliance and staff self-service |
| **MP** | myPOS | Payment terminals + merchant account + mobile app | Payments, Android terminals with app market, no monthly fee |
| **NO** | Next Order | All-in-one restaurant POS + commission-free online ordering | Online ordering, delivery dispatch, loyalty, one guest record |
| **STD** | Industry standard / AU requirement | Not confirmed on the products above but expected by the market or required by law | n/a |
| **OWN** | The platform's own addition | Our own differentiator | n/a |

> Note: "Hi POS" was treated as H&L POS, with HiPPOS also included in case that was the one meant.

---

## A2. POS: front of house

| Feature | Seen in | Phase |
|---|---|---|
| Counter / quick-sale mode | HL, HP, SI, NO | P1 |
| Table service mode | HL, SI, NO | P1 |
| Table map / floor plan with live table status | HL, SI, NO | P1 |
| Open tabs and bar tabs | HL, SI, STD | P1 |
| Dine-in, takeaway, pickup, delivery and phone orders on one ticket line | NO, SI | P1 |
| Menu categories with a customisable product grid | HL, HP | P1 |
| Menu builder with instant menu changes pushed to all devices | SI, NO | P1 |
| Modifiers, add-ons, $0 mods and forced choices | HL | P1 |
| Combos / meal deals, half-and-half | STD | P1 |
| Item and order notes (e.g. allergies, "no nuts") | NO | P1 |
| Upsell prompts / automated recommendations at order time | SI | P2 |
| Multiple price lists (happy hour, function, member pricing) | HL | P2 |
| Split bills: equally, unequally, by item or by seat | HL, HP, SI | P1 |
| Separate checks, merge tables, transfer tables | HL | P1 |
| Discounts, coupons and promos (%, $, new price) | HL, MP, SI, NO | P1 |
| Voids, comps and refunds/returns with manager PIN + reason | HL, SI, STD | P1 |
| Staff PIN / card login, every action logged against a user | HL, STD | P1 |
| Barcode / ticket scanning (bottleshop, retail items) | HL, MP, SI | P2 |
| Customer-facing display (order + menu) | HP, NO | P2 |
| Caller ID for phone orders | NO | P2 |
| Loyalty lookup at checkout | NO | P2 |
| **Offline mode**: take orders, close checks and print while offline, auto-sync later | HL, HP, SI | P1 |
| **Training mode**: practise without affecting live sales, tills or stock | HL | P2 |
| Mobile / handheld POS for table service, poolside and pop-up bars | HL, SI | P1 |
| Wait list management | HL, SI | P3 |
| Customisable staff dashboards / home screens per role | SI | P3 |
| Multi-language interface | SI | P5 |
| Cash drawer, float, till balancing and end-of-day cash-up | HL, STD | P1 |
| Receipts: print, email or SMS; QR code on receipt | HL, STD | P1 |

---

## A3. Kitchen

| Feature | Seen in | Phase |
|---|---|---|
| Kitchen printers with routing by station (bar, grill, cold) | HL, HP | P1 |
| Kitchen Display Screen (KDS) | HP, SI, NO | P1 |
| Course firing / hold and fire | STD | P1 |
| Ticket timers, bump and recall | STD | P1 |
| Order throttling (limit orders per time slot when busy) | NO | P2 |
| 86 / pause items across every channel at once | NO, STD | P1 |

---

## A4. Card payments at the till (customer payments)

These are payments **from customers** at the venue, handled by the POS. Paying wages and suppliers is Part B.

| Feature | Seen in | Phase |
|---|---|---|
| Integrated card terminal: amount sent from POS, no re-keying | HL, HP, SI, NO | P1 |
| Physical card tap / insert / swipe on a reader (not phone Tap to Pay) | HL, MP | P1 |
| Apple Pay / Google Pay / digital wallets | HP, MP, SI | P1 |
| Split tender (cash + card in one sale) | HP | P1 |
| Partial payments | SI | P1 |
| **Pay at Table**: terminal looks up the table, split equally/unequally, refund | HL, SI | P2 |
| Tipping, including tipping directly on the device | HL, SI, STD | P1 |
| Pre-authorisation for bar tabs | SI, STD | P2 |
| Weekend / public holiday surcharges and service charges, applied the same whatever the payment method | NO, STD | P1 |
| ~~Card surcharges~~ **removed**: banned in Australia from 1 Oct 2026 (eftpos, Visa, Mastercard, Amex). The POS must not add a fee for paying by card. | n/a | n/a |
| Payment requests / pay-by-link and QR code payments | MP, SI | P2 |
| MO/TO virtual terminal (phone payments) | MP | P3 |
| Token refunds (refund to the original card without it present) | SI | P2 |
| Digital signatures instead of paper signature slips | SI | P3 |
| Dual-mode terminals (integrated with POS or standalone) | SI | P3 |
| Deposits (bookings, functions) redeemed against the table | HL | P2 |
| Gift cards (sell, redeem, check balance) | HL, SI, NO | P2 |
| Remote device management: activate/deactivate terminals, transactions per terminal | MP, SI | P2 |
| Payment adapter layer: POS owns the orders, each provider plugs in behind it | OWN | P1 |
| Stripe as a second provider option | OWN | P5 |
| Other terminal providers (Tyro, Zeller, Adyen, own-brand) | HL, SI | P5 |
| Fast or instant settlement | MP | Depends on Square |

**Decisions for till payments: Square chosen**
- **Provider: Square.** 1.6% per in-person card payment with no fixed per-transaction fee; Square Reader from $65, also sold at JB Hi-Fi, Officeworks, Costco and Harvey Norman.
- **Venues connect their own Square account** with a "Connect Square" button in the platform's web app (Square OAuth). Square requires this for apps used by other sellers. The platform guides the setup.
- **Money goes straight to the venue.** The platform never holds funds and isn't responsible for chargebacks or refunds.
- **Branding:** the POS app carries the platform's own brand. Square's branding appears only at signup, in the venue's Square dashboard and on payouts.
- No platform commission or fees on top of Square's processing.
- **Why not Stripe first:** 1.65% + 10c per in-person payment (about 18c vs Square's 8c on a $5 coffee), and venues can no longer pass card fees on as surcharges.

---

## A5. Online ordering & self-ordering

| Feature | Seen in | Phase |
|---|---|---|
| Branded ordering website on the venue's own domain | NO | P2 |
| Commission-free ordering, flat monthly fee | NO | P2 |
| Pickup, delivery and at-table (QR) ordering | NO, SI | P2 |
| Guest mobile ordering across several outlets on one site (bar, pool, café) | SI | P3 |
| Online orders drop straight into the POS and kitchen | NO, SI | P2 |
| Standalone order tablet that prints direct (no full POS needed) | NO | P2 |
| One menu that updates across POS, website and marketplaces | NO, SI | P1 (POS ↔ web app) |
| Scheduled / pre-orders, cut-off times, holiday calendars | NO, SI | P2 |
| Online payments with multiple methods | NO, SI | P2 |
| Automatic customer updates (confirmed, on the way, delivered) | NO | P2 |
| Delivery apps (Uber Eats, DoorDash) straight into the POS; Menulog closed in Nov 2025. See integrations.md | NO | P3 |
| Native branded customer app (iOS/Android) | NO | P5 |
| Self-service kiosk | SI, STD | P5 |
| Order-at-table partner integrations | HL | P5 |

---

## A6. Delivery & dispatch

| Feature | Seen in | Phase |
|---|---|---|
| Own-driver dispatch board | NO | P3 |
| Batching deliveries by map zone, assigning drivers | NO | P3 |
| Driver status and live tracking | NO | P3 |
| Customer ETAs and delivery tracking | NO, SI | P3 |
| On-demand driver fleet when own drivers are busy | NO | P5 |
| Delivery zones and fees | STD | P3 |

---

## A7. Customers, loyalty & marketing

| Feature | Seen in | Phase |
|---|---|---|
| One customer record across POS, online, loyalty, bookings and delivery | NO, SI | P2 |
| Customer profiles: order history, lifetime spend, preferences, marketing consent | MP, SI, NO | P2 |
| Customer accounts (on-account / charge-back customers) | SI | P3 |
| Loyalty points and vouchers | HL, MP, SI, NO | P2 |
| Promotions management | SI, NO | P2 |
| Targeted marketing campaigns (SMS/email) tied to real orders | NO, HL | P3 |
| **Memberships / clubs**: member cards, member types, categories, points, subscriptions, fees | HL | P5 |
| Member discounts and promotions | HL | P5 |
| Guest feedback and online review management (reply to reviews) | SI | P5 |
| Import existing customer lists and flag duplicates | NO | P2 |

---

## A8. Bookings & reservations

| Feature | Seen in | Phase |
|---|---|---|
| Table reservations with covers, notes and VIP flags | NO, HL | P3 |
| Bookings visible on the POS; seating a booking opens the table | HL | P3 |
| Booking deposits redeemed when seated | HL | P3 |
| Table status synced to the booking system | HL | P3 |
| Integration with third-party booking platforms (e.g. Now Book It) | HL | P5 |

---

## A9. Hotel & accommodation (motels, pubs with rooms)

| Feature | Seen in | Phase |
|---|---|---|
| Look up in-house guests by room number or name | SI | P5 |
| Charge to room: post POS sales to the guest's room bill (folio) | SI, HL | P5 |
| Receipt number and tax detail posted with each room charge | SI | P5 |
| House accounts for pre-paid / internal charges | SI | P5 |
| Partial payments to room charge and house account; voids supported | SI | P5 |
| Show reservation / guest details to restaurant staff | SI | P5 |
| Integrations with hotel property management systems (Opera, Cloudbeds, Apaleo, Mews) | SI | P5 |

> Worth considering for Echuca/Moama motels and pubs with accommodation, but leave it out of the MVP.

---

## A10. Staff management: rostering

| Feature | Seen in | Phase |
|---|---|---|
| Drag-and-drop visual rosters with colour-coded shifts | WL | P3 |
| Roster by department / area across multiple sites | WL | P3 |
| Roster linked to award, pay rules and staff skill levels | WL | P3 |
| Compliance warnings while rostering (overtime, allowances, rule breaches) | WL | P3 |
| Labour cost shown live while building the roster | WL | P3 |
| Labour forecasting against expected sales | WL | P5 |
| Publish roster via push, email or SMS | WL | P3 |
| Roster templates / copy last week | STD | P3 |
| Open shifts staff can claim | OWN | P3 |

---

## A11. Staff management: time & attendance

| Feature | Seen in | Phase |
|---|---|---|
| Clock in/out on the POS terminal (PIN) | STD | P1 |
| Clock-in kiosk on a back-office PC or tablet, separate from the till | STD | P1 |
| PIN is the standard way to clock in on any device | STD | P1 |
| Optional fingerprint scanner (USB add-on) for faster clock-in and to stop buddy-punching. Staff must opt in with written consent; PIN always stays available; store a fingerprint template, never an image; privacy notice shown at sign-up; template deleted when staff leave | OWN | P3 |
| Clock in/out on the mobile app with GPS recorded | WL | P3 |
| Manual clock-in when GPS isn't available | WL | P3 |
| **Geofence**: only allow clock-in when on site | OWN | P3 |
| Photo on clock-in (buddy-punching prevention) | STD | P3 |
| Break tracking | STD | P3 |
| Electronic timesheets, auto-built from clock data | WL | P3 |
| Timesheet approval by managers (approved timesheets feed Part B payroll) | WL | P3 |
| Late / no-show alerts | OWN | P3 |
| Clocking device management | WL | P3 |

---

## A12. Staff app (Wageloch Mobile equivalent)

| Feature | Seen in | Phase |
|---|---|---|
| View upcoming shifts and shift notes | WL | P3 |
| Shift replacement / swap requests | WL | P3 |
| Leave requests: leave type, part-day, view pending/booked/declined | WL | P3 |
| Unavailability requests | WL | P3 |
| Push notifications (roster published, approvals, alerts) | WL | P3 |
| Onboarding inside the app | WL | P3 |
| Browser staff portal with the same core functions | WL | P3 |
| Manager controls: which requests are allowed, what roster detail is visible, who gets alerts | WL | P3 |
| Per-staff enable for mobile clocking | WL | P3 |
| **Expected pay** for each shift and the week | OWN | P4 |
| Payslips and leave balances in the app (from Part B) | STD | P4 |
| **Manager mode**: live sales vs wage %, approvals in one place | OWN | P3 |
| Team messages / announcements | OWN | P3 |
| One login shared between POS PIN and staff app | OWN | P3 |
| See who you're working with on each shift, plus shift notes from the manager | OWN | P3 |
| Leave balance shown while requesting leave | OWN | P4 |
| Split shifts shown together, with the break between them | WL | P3 |
| Your own clock-in and clock-out history | WL | P3 |
| Add shifts to your phone calendar | STD | P3 |

---

## A13. HR & onboarding

| Feature | Seen in | Phase |
|---|---|---|
| Digital onboarding: TFN declaration, super fund choice or stapled fund, bank details, contact details | WL, STD | P3 |
| Fair Work Information Statement (and casual employment statement) issued at onboarding | STD (required) | P3 |
| Employment contracts with e-signing | STD | P3 |
| Onboarding completion checks (staff often fill it in wrong) | OWN | P3 |
| Central record of qualifications, certificates, visas, police checks | WL | P3 |
| Expiry alerts for RSA, food safety and other certificates | OWN | P3 |
| Staff records and employee management | HL, SI, WL | P3 |
| Staff performance reporting | HP, SI | P3 |
| Task management / checklists for staff | SI | P5 |
| Role-based permissions (owner, manager, cashier, driver) | HL, SI, NO | P1 |

> Onboarding is the easy part and needs no ATO registration, so it's a quick win. The details it collects (TFN, super, bank) feed straight into Part B.

---

## A14. Inventory & stock

| Feature | Seen in | Phase |
|---|---|---|
| Real-time stock tracking | HL, HP, SI, NO | P2 |
| Low-stock alerts | HP, SI | P2 |
| Automated reordering / supplier purchase orders | HP, SI | P3 |
| Stock per outlet or for the whole group | SI | P3 |
| Transfer stock between locations | SI | P3 |
| Standard pre-filled stock items to build menus and recipes quickly | SI | P3 |
| Recipe costing and ingredient-level stock | SI, STD | P3 |
| Wastage tracking | STD | P3 |
| Stocktakes | STD | P3 |

---

## A15. Reporting & back office

| Feature | Seen in | Phase |
|---|---|---|
| Live sales dashboard from phone, tablet or PC | HP, SI, NO | P1 |
| Reports by location, channel, hour, item, staff and payment type | NO, HL, SI | P1 |
| Prebuilt reports + custom report builder + data export | SI | P2 |
| Group reporting by brand, property or location | SI, NO | P5 |
| Staff sales performance / sales attributed to staff | HP, SI, STD | P2 |
| **Wage-to-sales %** | OWN | P3 |
| Tips management and reporting | HL | P2 |
| Group dashboard with per-store revenue and exception alerts | NO | P5 |
| Accounting integration (Xero, MYOB, QuickBooks): daily sales, payments, tips, vouchers and supplier bills sent to the venue's own books. See integrations.md | HL, SI | P1 / P2 |
| GST-ready reporting (for venues that are registered) | STD | P1 |
| Back-office web app (Sysnet equivalent) | HL | P1 (web app) |

---

## A16. Multi-venue, franchise & platform

| Feature | Seen in | Phase |
|---|---|---|
| Multi-outlet management from one dashboard | HL, HP, SI, WL, NO | P2 |
| HQ control of menus, pricing, staff and promos across stores | NO, SI | P5 |
| Menu parity tracking (flag stores whose menus have drifted) | NO | P5 |
| Franchise / multi-brand with separate brand reporting | NO, SI | P5 |
| Runs on any hardware: Windows, Android, iOS, Linux | SI | P2 |
| Own-brand hardware option (terminals, tablets with barcode/4G/printer) | SI | P5 |
| Android mobile device management for handhelds | SI | P2 |
| Cloud hosting with encrypted storage and regular backups | HP, SI | P1 |
| Zero-downtime updates pushed remotely | SI | P2 |
| 99.9% uptime target | HP, NO | P1 |
| Two-factor authentication for admin sign-in | NO | P1 |
| Centralised security management | SI | P1 |
| Audit log: config changes, refunds, voids, price edits | NO, WL | P1 |
| Open / public API | HL, SI, WL | P5 |
| Fiscal / tax compliance for other countries | SI | Not planned (AU only for now) |
| Hardware recommendations, setup and staff training | NO, HL, SI | P1 |
| Data migration from the venue's old system | NO | P2 |
| Onboarding, live support and 24/7 support | HP, HL, SI | P1 |

---

# PART B: PAYROLL (on hold)

> **Status, 18 Dec 2026:** payroll is on hold; decide later. **B6 Bills & expenses and B7 Bookkeeping & BAS are out of scope:** venues keep Xero, MYOB or QuickBooks, and the platform sends sales, payments, tips, vouchers and supplier bills into them (integrations.md). Until payroll is decided, approved timesheets and tips export to the venue's payroll software.

## B1. Purpose and scope

A pay-out system for the platform's venues, built into the same platform as Part A. (Originally pay-out and bookkeeping; bookkeeping is now out of scope.)

- **In scope:** paying wages, super and supplier bills; recording expenses; bank reconciliation; payroll and BAS reporting.
- **Out of scope:** taking income. No invoicing, no card payments, no Stripe. Customer payments stay on the POS (A4).
- **Why no Stripe:** Stripe is built for money coming in. It isn't built to pay wages or super in Australia.

**Competitors:** Xero and MYOB (books and payroll); Employment Hero, Deputy and Tanda (rostering, HR and payroll).
**Platform angle:** POS, rostering, onboarding and payroll in one login at one flat price.

**Type column:** **REQ** = required by law/ATO · **STD** = expected in payroll/accounting software · **OWN** = our addition

---

## B2. Payroll

| Feature | Type | Phase |
|---|---|---|
| Pay runs: weekly, fortnightly, monthly | STD | P4 |
| Pay built automatically from approved timesheets (A11) | OWN | P4 |
| Award interpretation: penalty rates, overtime, casual loading, junior rates, allowances, split shifts (start with the Hospitality Industry (General) Award) | REQ | P4 |
| Enterprise agreement (EBA) support | STD | P5 |
| Plain-language setup for tricky rules (overtime rates, TOIL conversion) | OWN | P4 |
| PAYG withholding calculated from ATO tax tables | REQ | P4 |
| Payslips (email + staff app) | REQ | P4 |
| Leave accruals, balances and leave paid in pay runs | REQ | P4 |
| State public holiday calendars | STD | P4 |
| Termination / final pays | STD | P5 |
| Pay-run review screen before finalising (flag unusual pays) | OWN | P4 |

---

## B3. Paying out

Launch with a **payments partner** (see B10), not ABA files.

| Feature | Type | Phase |
|---|---|---|
| One-click pay runs: wages paid through the payments partner's API, no file upload | OWN | P4 |
| Real-time payouts over NPP, any day including weekends and public holidays | STD | P4 |
| Pay to bank account or PayID | STD | P4 |
| Wage money pulled from the venue's bank account each pay run (PayTo), so the platform never holds funds | OWN | P4 |
| Check employee bank account names before paying (Confirmation of Payee), where the partner supports it | STD | P4 |
| Supplier bills paid in the same run | OWN | P4 |
| Payment status tracking (sent, paid, failed) with failed-payment alerts | STD | P4 |
| ABA bank file export as a backup only | STD | P4 |

---

## B4. Superannuation

| Feature | Type | Phase |
|---|---|---|
| Super guarantee calculated on each pay run | REQ | P4 |
| **Payday Super:** from 1 July 2026, super must be paid so the fund receives it within 7 business days after each payday | REQ | P4 |
| SuperStream payments through the payments/super partner (see B10). The ATO's free Small Business Superannuation Clearing House closed on 1 July 2026. | REQ | P4 |
| Stapled super fund lookup for new staff with no fund choice | REQ | P3 (onboarding) |
| Alerts when a super payment is late or rejected by the fund | OWN | P4 |

---

## B5. ATO reporting & compliance

| Feature | Type | Phase |
|---|---|---|
| **Single Touch Payroll (STP Phase 2)** lodged each pay run | REQ | P4 |
| STP lodged through a sending service provider (SSP), e.g. OZEDI | STD | P4 |
| Register the platform's company as a digital service provider with the ATO | REQ | P4 (before launch) |
| Meet the ATO Operational Security Framework (applies even when using an SSP) | REQ | P4 (before launch) |
| End-of-financial-year STP finalisation | REQ | P4 |
| Fair Work record keeping (time and wages records kept for 7 years) | REQ | P3 |

---

## B6. Bills & expenses (out of scope)

> Kept for reference only. Supplier bills now go from stock receiving to the venue's accounting software as draft bills.

| Feature | Type | Phase |
|---|---|---|
| Record supplier bills with due dates | STD | P4 |
| Supplier list with bank details | STD | P4 |
| Receipt and bill upload / storage | STD | P4 |
| Expense categories | STD | P5 |
| Link stock purchase orders (A14) to supplier bills | OWN | P5 |

---

## B7. Bookkeeping & BAS (out of scope)

> Kept for reference only. Venues keep their own accounting software.

Recording and reporting only. Nothing is invoiced or collected.

| Feature | Type | Phase |
|---|---|---|
| Chart of accounts | STD | P5 |
| Record expenses, wages, super and PAYG withheld | STD | P5 |
| Bank feeds through an open banking provider (not Stripe) | STD | P5 |
| Bank reconciliation | STD | P5 |
| POS sales pulled in automatically from the POS for GST reporting | OWN | P5 |
| GST tracking (most venues are GST-registered) | REQ | P5 |
| BAS reports (GST and PAYG withholding) | REQ | P5 |
| Profit and loss and basic financial reports | STD | P5 |
| Accountant access / export | STD | P5 |

---

## B8. Importing from other systems

Other POS and rostering apps are **import-only**: venues bring their data across once, in **Settings > Import data**. Accounting software now connects properly (integrations.md); the accounting imports below are still useful for bringing suppliers and payroll history across. Each import reads the data, shows a preview with any rows that need fixing, then disconnects.

| Import from | What comes across | Method | Phase |
|---|---|---|---|
| Square POS | Menu items, modifiers, categories, customers, gift card balances | One-off connect, or CSV | P1 |
| Other POS (H&L, Lightspeed, Kounta and others) | Menu, customers, gift card balances | CSV with the platform's templates | P1 |
| Rostering apps (Deputy, Tanda, Wageloch and others) | Staff, contact details, availability, award levels | CSV with the platform's templates | P3 |
| Xero, MYOB (payroll) | Staff, pay rates, **year-to-date pay, tax and super** (needed to keep STP correct when switching mid-year), leave balances, super funds, bank details | One-off connect, or CSV | P4 |
| Xero, MYOB (books) | Suppliers, chart of accounts, opening balances | One-off connect, or CSV | P5 |

| Import feature | Type | Phase |
|---|---|---|
| Downloadable CSV templates for every import | OWN | P1 |
| Preview before import, with rows that need fixing flagged | OWN | P1 |
| Import history (date, source, records, result) | OWN | P1 |
| Done-for-you import by the platform's team during onboarding | OWN | P1 |
| Generic timesheet CSV export, so venues can keep paying staff in their own payroll software (now an export to Xero Payroll, MYOB, Employment Hero or CSV) | STD | P3 |

---

## B9. Payroll build order (if it goes ahead)

1. **Rostering and onboarding** (Part A, P3): no ATO registration needed.
2. **Timesheet export to the venue's payroll software** (P3): Xero Payroll, MYOB, Employment Hero or CSV.
3. **Payroll with one-click payouts through the payments partner** (P4): after ATO registration and the security framework are in place, lodging STP through a sending service provider.
4. **Super through the partner setup** (P4): meets Payday Super.
5. ~~Bookkeeping and BAS reports~~ dropped: venues keep their accounting software.

> Payroll is far harder than rostering or accounting. Underpaying staff under the award is a Fair Work problem for venues, and it reflects on the platform. Build it last, carefully.

---

## B10. Payments partner: setup options (decision pending)

No single provider covers wages, super and STP. Two realistic setups:

1. **Zepto + OZEDI**
   - Zepto: real-time wage payouts (NPP, PayID, PayTo) and bank account name checks.
   - OZEDI: SuperStream super data and STP lodging (ATO-accredited sending service provider).
   - Same combination Employment Hero uses for its HeroClear super clearing.

2. **Monoova (+ SuperAPI) + OZEDI**
   - Monoova: real-time wage payouts (NPP, PayID, PayTo), BPAY for bills, built for payroll platforms and white-label ready.
   - SuperAPI: Payday Super validation and payment with Monoova.
   - OZEDI: STP lodging. Check whether a separate clearing house is also needed for SuperStream.

**To ask both before deciding:** will they onboard a small, early platform; fees per payout; how venues' funds are held and whether the platform's company needs a licence.

---

# SHARED

## S1. Platform requirements

- **The platform's own branding everywhere in the apps.** Square's branding appears only at signup, in the venue's Square dashboard and on payouts.
- **POS connects to the platform's web app.** Venues edit menu and prices in the web app, which also runs their website.
- **Two POS offers:** handheld-only, or full POS system.
- **Planned pricing:** $120/month, 0% commission, no platform fees on top of card processing. Includes the POS app, website management, a client website on a custom domain (domain extra, or client brings their own) and online ordering. (Pricing for Part B not yet set.)
- **Physical card readers.** No reliance on phone Tap to Pay or newer phones.
- **Venues connect their own Square account** through the platform's web app, with the platform guiding setup. The platform never holds venue funds.
- **One login, one bill** across POS, staff, stock, operations and functions.
- **Accounting connects; other POS and rostering apps don't.** Venues keep Xero, MYOB or QuickBooks and the platform sends data into them. Other POS and rostering systems are import-only (B8). Full list of connections in integrations.md.

---

## S2. Gaps to exploit

Taken from competitor reviews and positioning; reviews are anecdotal but worth designing around.

- **Menu setup errors** (Next Order reviews mention wrong prices and add-ons after setup). Offer a done-for-you menu build with a sign-off check before go-live.
- **Over-promised integrations** (Next Order reviews). Only advertise integrations that are live.
- **Hard payroll rules** (Wageloch reviews mention overtime and TOIL rules are hard to set up). Ship award templates with plain-language rule editing.
- **Incomplete onboarding** (Wageloch reviews). Use required fields and validation in the staff app.
- **Enterprise pricing and complexity** (Infrasys and H&L target large hotels and groups, with quote-based pricing). Offer the same core features to small regional venues at a flat, published price.
- **Too many vendors.** Venues currently pay separately for POS, rostering, payroll and accounting. Bundle them in one login and one bill.

---

## S3. Full build order

1. **P1 MVP:** POS front of house, kitchen, Square card payments, offline mode, web app menu sync, basic reports, POS clock-in, permissions and audit log, menu and customer import from Square POS or CSV.
2. **P2 Online & customer:** online/QR ordering, pay at table, gift cards, loyalty, customer database, stock basics, customer display, token refunds.
3. **P3 Staff:** rostering, staff app, timesheets, onboarding, certificates, bookings, delivery dispatch, stock transfers, staff import, generic timesheet CSV export.
4. **P4 Payroll (on hold):** ATO registration and security framework, payroll with award interpretation, STP via sending service provider, one-click payouts through the payments partner, super through the partner setup, supplier bills.
5. **P5 Advanced:** memberships, hotel room charges, marketplaces, kiosk, franchise tools, API.

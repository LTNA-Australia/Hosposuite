# POS System: Features

Everything the platform's point of sale needs: the till, kitchen screen, payments, online ordering, customers, bookings and POS reporting. Other modules have their own files (see README.md).

_Last updated: 18 Dec 2026_

---

## Key

**Phases:** **P1** MVP · **P2** online and customers · **P3** staff features · **P4** payroll · **P5** advanced

**Seen in**

| Code | Product |
|---|---|
| **HL** | H&L POS (Exceed POS + Sysnet) |
| **HP** | HiPPOS |
| **SI** | Shiji Infrasys POS |
| **MP** | myPOS |
| **NO** | Next Order |
| **STD** | Industry standard or Australian requirement |
| **OWN** | The platform's own addition |
| **VENUE** | Gap seen in a working venue's setup (a hotel restaurant running Infrasys and Wageloch) |

---

## 1. Decisions already made

- **Card payments: Square.** 1.6% per in-person card payment, no fixed fee per transaction. Square Reader from $65.
- **Venues connect their own Square account** with a "Connect Square" button. Money goes straight to the venue; the platform never holds funds.
- **The platform's own branding in the app.** Square's branding only appears at signup, in the venue's Square dashboard and on payouts.
- **Physical card readers.** No reliance on phone Tap to Pay.
- **Two offers:** handheld only, or full POS.
- **Planned price:** $120/month, 0% commission, no platform fees on top of card processing. Includes the POS, website, online ordering and a custom domain (domain extra).
- **Card surcharges are banned** in Australia from 1 Oct 2026. Weekend and public holiday surcharges are fine if they apply whatever the payment method.
- **Accounting connects, other POS systems don't.** Daily sales, payments, tips and vouchers go to the venue's Xero, MYOB or QuickBooks (integrations.md). Other POS and rostering systems are import-only.
- **Areas.** Every till, handheld and kitchen screen belongs to a venue area (see below and venue-areas.md).

---

## How the POS works in each area

Each device belongs to a venue area (venue-areas.md). The area sets what the device opens on, which menu and prices it uses and where its dockets go. Defaults:

| Area | Device opens on | What's different there |
|---|---|---|
| **Admin** | Dashboard, no till | Cash-up, reports, settings, approvals |
| **Bar** | Drinks grid with open tabs down the side | Fast counter mode, repeat round, quick cash buttons ($10, $20, $50), RSA and liquor hours checks, cash drop alerts |
| **Dining** (Bistro, Restaurant, Café) | Table map | Seats and courses, bookings on the map, QR requests from tables, pay at table |
| **Kitchen** | Kitchen screen by station | No selling; prep lists, food safety checks and labels on the same tablet |
| **Bottle shop** | Scan screen | Barcode first, ID prompts, packaged liquor hours, case and multi-buy pricing |
| **Functions** | Today's functions | Function tabs with limits, package drinks at $0, minimum spend tracker, run sheet |
| **Front desk** | Room enquiry | Room charges, guest lookup, gift vouchers, takeaway orders |
| **Online** | No device | Orders route to the kitchen and bar like a till order, labelled with the channel |

**Across areas:** a bistro server's drink order prints at the bar marked "BIS T6"; a bar tab can move to a bistro table when the group sits down to eat; a manager can switch a device's area for one shift.

---

## 2. Staff login and access

| Feature | Seen in | Phase |
|---|---|---|
| PIN login on every till and handheld | HL, STD | P1 |
| Optional staff card or tag tapped on the reader to log in (faster than typing a card number) | SI, OWN | P2 |
| One login screen with one PIN pad (the venue's current till has two Login buttons on one screen) | VENUE | P1 |
| Every action logged against the staff member | HL, STD | P1 |
| Role-based permissions (owner, manager, server, bartender, kitchen, driver) | HL, SI, NO | P1 |
| Manager PIN override for voids, refunds, discounts and drawer opens | HL, SI, STD | P1 |
| Auto lock after inactivity, and lock button on the rail | STD | P1 |
| Training mode: practise without affecting sales, tills or stock | HL | P2 |

---

## 3. Ordering

| Feature | Seen in | Phase |
|---|---|---|
| Counter / quick-sale mode | HL, HP, SI, NO | P1 |
| Table service mode | HL, SI, NO | P1 |
| Bar mode: fast tabs and repeat rounds | SI | P1 |
| Dine in, takeaway, pickup, delivery and phone orders on one screen | NO, SI | P1 |
| Menu categories with a large tap grid | HL, HP | P1 |
| Search the menu | STD | P1 |
| Modifiers, add-ons, $0 options and forced choices (size, milk, cooking temperature) | HL | P1 |
| Combos and meal deals | STD | P1 |
| Item notes and allergy flags sent to the kitchen; allergy button warns about items containing the guest's allergens (food-safety-and-prep.md) | NO, OWN | P1 |
| Courses: entree, main, dessert, with hold and "start now" | STD | P1 |
| Seat numbers on items | STD | P2 |
| Repeat last round (bar) | STD | P2 |
| Upsell prompts at order time | SI | P2 |
| Multiple price lists (happy hour, function, staff, member) | HL | P2 |
| Items paused (86'd) on every till, kitchen screen and online at once | NO, STD | P1 |
| Barcode scanning for packaged and bottle-shop items | HL, MP, SI | P2 |
| Caller ID for phone orders | NO | P2 |
| Customer-facing display at the counter | HP, NO | P2 |

---

## 4. Tables, tabs and open bills

| Feature | Seen in | Phase |
|---|---|---|
| Floor plan by area (inside, outdoor, bar) | HL, SI, NO | P1 |
| Clear table states at a glance: free, seated, ordered, bill printed, waiting too long | OWN | P1 |
| Amount and time shown on each table (the venue's current map shows only table numbers in grey) | VENUE | P1 |
| **Open bills list** as well as the map, sortable by table, time or amount ("Card View" in Infrasys) | SI | P1 |
| Search for a table or tab | SI | P1 |
| Open tabs with a card held (pre-authorisation) | SI, STD | P2 |
| Transfer items, transfer tables, merge tables | HL | P1 |
| Split bill: evenly, by item, by seat, or by amount | HL, HP, SI | P1 |
| Wait list with "table ready" texts (customers-marketing.md) | HL, SI | P3 |
| Bookings shown on the map; seating a booking opens the table | HL | P3 |

---

## 5. Payments at the till

| Feature | Seen in | Phase |
|---|---|---|
| Amount sent to the Square Reader, no re-keying | HL, HP, SI, NO | P1 |
| Tap, insert or swipe a physical card | HL, MP | P1 |
| Apple Pay, Google Pay and other wallets | HP, MP, SI | P1 |
| Cash with change due and drawer open | STD | P1 |
| Split tender (part cash, part card) and partial payments | HP, SI | P1 |
| Tipping on the till or reader, with a same-size "No tip" button; tip sharing in money-handling.md | HL, SI, STD | P1 |
| Weekend and public holiday surcharges, service charges | NO, STD | P1 |
| Discounts with saved reasons (for example "Loyalty welcome drink", "Staff meal", "Manager comp") so they don't live on sticky notes | VENUE, OWN | P1 |
| Refunds and voids with manager PIN and a reason | HL, SI, STD | P1 |
| Token refunds to the original card without it present | SI | P2 |
| Pay at table on a handheld | HL, SI | P2 |
| Gift cards: sell, redeem, check balance; online vouchers in customers-marketing.md | HL, SI, NO | P2 |
| Deposits for bookings and functions redeemed on the bill | HL | P2 |
| Pay-by-link and QR payments | MP, SI | P2 |
| Phone payments (MO/TO) | MP | P3 |
| Charge to a hotel room or house account | SI, HL | P5 |
| Payment adapter so Stripe and others can be added later | OWN | P1 / P5 |
| Receipts: print, email, text or none | HL, STD | P1 |

---

## 6. Kitchen screen and dockets

| Feature | Seen in | Phase |
|---|---|---|
| Kitchen printers routed by station (grill, cold, coffee, bar) | HL, HP | P1 |
| Kitchen screen with tickets by station | HP, SI, NO | P1 |
| Ticket timers; overdue tickets marked | STD | P1 |
| Bump, recall and tap one item to mark it done | STD | P1 |
| Held courses with "start now" | STD | P1 |
| **Reprint docket** from the ticket menu | STD | P1 |
| **Food ready:** tells the server the food is ready to run | OWN | P1 |
| Rush a ticket to the front | STD | P2 |
| Move a ticket to another station | STD | P2 |
| Message front of house ("out of salmon, 5 minute delay") | OWN | P2 |
| Mark an item out of stock from the kitchen | NO, STD | P1 |
| "All day" totals of everything still to make | STD | P1 |
| Pages and compact view when tickets don't fit; oldest tickets stay on page 1 | STD | P1 |
| Order throttling when the kitchen is slammed | NO | P2 |
| Allergy flag that can't be missed: "Allergy seen" must be tapped before the ticket can be bumped (food-safety-and-prep.md) | OWN | P1 |
| Sounds for new and late tickets | STD | P2 |
| Expo screen for the pass | STD | P3 |
| Cook-time reports by item and hour | OWN | P3 |

---

## 7. Shift and end of day

| Feature | Seen in | Phase |
|---|---|---|
| Float set at opening | HL, STD | P1 |
| Blind cash-up by denomination, then the difference is shown; floats, cash drops and the safe are in money-handling.md | HL, STD | P1 |
| **Digital end-of-shift report** sent to the manager or accounts automatically, instead of paper journal sheets and EFTPOS dockets handed to reception | VENUE, OWN | P1 |
| Card totals matched to Square automatically (no separate EFTPOS batch total to write down) | VENUE, OWN | P1 |
| All discounts, refunds and comps listed in the report with staff and reason | VENUE, OWN | P1 |
| Close the till; reopen needs a manager | STD | P1 |
| Closing checklist for the area must be finished before close (operations.md, optional) | OWN | P2 |
| Manager's end-of-shift log book note (operations.md, optional) | OWN | P2 |
| Day closed sends daily sales to the venue's accounting software (integrations.md) | OWN | P1 |

---

## 8. Notices and venue info on the till

| Feature | Seen in | Phase |
|---|---|---|
| **"Today" notice** on the order screen: specials, wine of the week, reminders, set from the dashboard (replaces sticky notes on the screen) | VENUE, OWN | P1 |
| Paused items listed for front of house | STD | P1 |
| Messages from the kitchen shown on the till | OWN | P2 |

---

## 9. Online and self-ordering

| Feature | Seen in | Phase |
|---|---|---|
| One menu that updates the POS, website and online ordering | NO, SI | P1 |
| Branded ordering website on the venue's domain | NO | P2 |
| Commission-free ordering on the flat monthly fee | NO | P2 |
| Pickup, delivery and QR table ordering | NO, SI | P2 |
| Online orders straight into the POS and kitchen | NO, SI | P2 |
| Scheduled orders, cut-off times, holiday hours | NO, SI | P2 |
| Order updates to the customer (confirmed, ready, on the way) | NO | P2 |
| Standalone order tablet that prints direct | NO | P2 |
| Ordering across several outlets on one site (bar, pool, café) | SI | P3 |
| Delivery zones, dispatch board, drivers | NO | P3 |
| Uber Eats and DoorDash orders straight into the POS and kitchen, no extra tablets (integrations.md; Menulog closed in Nov 2025) | NO | P3 |
| QR at the table: call staff, ask for the bill, pay and split (customers-marketing.md) | OWN | P2 |
| Self-service kiosk | SI, STD | P5 |

---

## 10. Customers and loyalty

| Feature | Seen in | Phase |
|---|---|---|
| One customer record across till, online, bookings and loyalty | NO, SI | P2 |
| Order history, spend, preferences, marketing consent | MP, SI, NO | P2 |
| Loyalty points and vouchers | HL, MP, SI, NO | P2 |
| Promotions | SI, NO | P2 |
| Customer accounts (charge now, pay later) | SI | P3 |
| SMS and email campaigns, with consent records (customers-marketing.md) | NO, HL | P3 |
| Memberships and clubs | HL | P5 |
| Google reviews in the dashboard and feedback after a visit (customers-marketing.md) | SI | P3 |

---

## 11. Bookings

| Feature | Seen in | Phase |
|---|---|---|
| Reservations with covers, notes, VIP and allergy flags | NO, HL | P3 |
| Deposits | HL | P3 |
| Functions and events: quotes, deposits, function tabs (functions-events.md) | HL | P3 |
| Connect an outside booking platform instead (integrations.md) | OWN | P3 |
| Bookings on the floor plan | HL | P3 |

---

## 12. Hotel venues

| Feature | Seen in | Phase |
|---|---|---|
| Look up in-house guests by room or name ("PMS Room Enquiry" on the venue's current till) | SI | P5 |
| Charge to room, posted to the guest's bill with receipt and tax detail | SI, HL | P5 |
| House accounts | SI | P5 |
| Links to hotel booking systems (Opera, Cloudbeds, Mews) | SI | P5 |

---

## 13. POS reports

| Feature | Seen in | Phase |
|---|---|---|
| Live sales from phone, tablet or PC | HP, SI, NO | P1 |
| Sales by hour, item, staff, area and payment type | NO, HL, SI | P1 |
| Discounts, voids and refunds report by staff | STD | P1 |
| Tips report | HL | P2 |
| GST reporting for registered venues | STD | P1 |
| Custom reports and export | SI | P2 |
| Every report filters by venue area | OWN | P1 |
| Fraud alerts on voids, refunds, discounts and drawer opens (money-handling.md) | OWN | P2 |
| Forecasts, menu performance and plain-language insights (insights.md) | OWN | P3 |

---

## 14. Devices and platform

| Feature | Seen in | Phase |
|---|---|---|
| Counter tablet, handheld phone and kitchen screen apps | OWN | P1 |
| Offline mode: orders saved on the device and synced later | HL, HP, SI | P1 |
| Pair and manage devices from the dashboard | MP, SI | P1 |
| Cloud hosting, encrypted storage, backups | HP, SI | P1 |
| Audit log of price changes, refunds, voids and settings | NO | P1 |
| Two-factor sign-in for the dashboard | NO | P1 |
| Updates pushed without downtime | SI | P2 |
| Import menu, customers and gift cards from Square POS or a CSV | OWN | P1 |

---

## 15. Designed so far (Penpot)

- **POS file:** staff login, order screen, item options, tables, payment, waiting for card, paid, handheld order, handheld review and pay, handheld offline.
- **Kitchen Screen file:** kitchen screen, ticket options, busy compact view.
- **Still to design:** cash payment, split bill by item, end-of-shift report, refunds and voids, takeaway queue, open bills list, "Today" notice.

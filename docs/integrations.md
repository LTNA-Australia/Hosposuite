# Integrations: Features

What connects to the platform and what's sent each way.

**The rule:** the platform runs the venue's POS, staff, stock and operations itself. It does **not** replace accounting, so it connects properly to the venue's accounting software. Other POS and rostering systems are **import only**: venues bring their data across once, then switch them off.

_Last updated: 18 Dec 2026_

---

## Key

**Phases:** **P1** MVP · **P2** online and customers · **P3** staff and operations · **P5** advanced

---

## 1. Accounting software

**Supported:** Xero first (P1), then MYOB Business and QuickBooks Online (P2). Others (Reckon, Sage) if venues ask.

### What's sent

| Data | How it lands in the accounting software | Phase |
|---|---|---|
| **Daily sales** | One summary per trading day, split by income account (food, beer, wine, spirits, functions, room hire) and GST code, tagged by area (a Xero tracking category such as "Area: Bistro") | P1 |
| **Payments by type** | Square card, cash, gift voucher used, room charge, account customer, each to its own clearing account so bank reconciliation matches | P1 |
| **Square fees** | From Square's payout records, as a fee expense against the card clearing account | P1 |
| **Discounts and refunds** | Shown against sales so nothing is hidden in a net figure | P1 |
| **Weekend and public holiday surcharges** | Their own income line | P1 |
| **Tips** | To a "tips owed to staff" liability account, then cleared when paid out | P3 |
| **Gift voucher sales** | To a "vouchers owed" liability account; moved to income when used | P2 |
| **Function deposits** | To a "deposits received" liability account; moved to income on the day of the function | P3 |
| **Cash banked** | As a deposit matching the bank statement line | P2 |
| **Petty cash and paid-outs** | As spend money with the receipt photo attached | P2 |
| **Supplier invoices** | Deliveries received in stock (stocktake.md) sent as draft bills with the invoice photo, for the venue to approve and pay in its accounting software | P2 |
| **Wages** | Until payroll is decided, nothing; wages stay in the venue's payroll software. If the platform's payroll goes ahead later, a wage journal per pay run | P4 |

### How it works

| Feature | Details | Phase |
|---|---|---|
| **Connect** | Settings > Connections > Xero: sign in, pick the organisation. | P1 |
| **Mapping screen** | Platform categories on the left, the venue's accounts on the right, with suggested matches from the account names. GST codes checked. Accountants can be invited to do this step. | P1 |
| **Tracking by area** | Each venue area maps to a tracking option, so profit by area shows up in the venue's own reports. | P1 |
| **When it sends** | Automatically after each day is closed on the POS (for example at 4am), or by hand. | P1 |
| **Locked once sent** | Changing a sent day creates an adjustment entry rather than editing history. | P1 |
| **Errors in plain words** | "Xero rejected Tuesday's sales: the account 'Beer Sales' was archived. Pick another account." Shown on Home until fixed, with Resend. | P1 |
| **Bring across from accounting** | Chart of accounts, tax rates, suppliers and their details, so setup is quick. | P1 |
| **Accountant access** | A read-only login for the venue's accountant to see sales and cash reports. | P2 |

---

## 2. Payroll software (while payroll is on hold)

| Feature | Details | Phase |
|---|---|---|
| **Timesheet export** | Approved hours per person, split into ordinary, evening, Saturday, Sunday, public holiday and overtime where the award rules are set up. | P2 |
| **Supported** | Xero Payroll, MYOB, Employment Hero, plus a CSV for anything else. | P2 |
| **Tips export** | Each person's tip share as a pay item. | P3 |
| **Staff details** | New staff details collected in onboarding (staff-management.md) can be sent to the payroll software, so they're only typed once. Tax file numbers are handled under the TFN rules (company-side.md). | P3 |

---

## 3. Booking platforms

The platform has its own bookings (pos-system.md section 11). Venues already on another booking system can connect it instead.

| Feature | Details | Phase |
|---|---|---|
| **Bookings onto the table map** | Bookings from the connected platform show on the POS tables screen with name, size and notes. | P3 |
| **Status back** | Seated, finished and no-show sent back, so the booking platform's records stay right. | P3 |
| **Spend back** | Bill totals sent back where the platform supports it, for guest history. | P5 |
| **Which ones** | Chosen by what local venues use most (for example OpenTable, SevenRooms, ResDiary, NowBookIt). Only listed as available once live. | P3 |

---

## 4. Delivery apps

**Uber Eats** and **DoorDash** are the two big platforms in Australia since Menulog closed on 26 November 2025.

| Feature | Details | Phase |
|---|---|---|
| **Orders straight in** | Delivery orders arrive on the POS and kitchen screens like any other order, marked with the app's name. No separate tablets. | P3 |
| **Menu sync** | Menu, prices and photos pushed from the platform. Delivery prices can be set higher than in-venue to cover commission. | P3 |
| **Out of stock sync** | Marking an item unavailable on the till hides it on the apps too. | P3 |
| **Pause when busy** | One button pauses delivery orders for 15, 30 or 60 minutes. | P3 |
| **Order status** | Accepted, preparing, ready for pickup sent back to the app. | P3 |
| **Commission report** | Sales, commission and net per app, so venues see what delivery really earns. | P3 |
| **How we connect** | Direct links with each app need partner approval; a delivery aggregator can be used until then. | P3 |
| **Own delivery** | The venue's own delivery (pos-system.md section 9) stays the cheaper option and is promoted on the venue's website. | P2 |

---

## 5. Open API

| Feature | Details | Phase |
|---|---|---|
| **REST API** | Read and write menus, orders, sales, customers, stock, staff and shifts, with scopes per app. | P5 |
| **Webhooks** | Events such as order created, sale closed, item out of stock, roster published, shift started. | P5 |
| **Keys and apps** | Per-venue API keys and app sign-in, with the venue choosing what each app can see. Removing access is one click. | P5 |
| **Limits** | Rate limits and logs of every call. | P5 |
| **Sandbox** | A test venue with sample data for developers. | P5 |
| **Docs** | Public developer docs with examples. | P5 |
| **Data export** | Any venue can export all its data as CSV at any time, API or not. | P1 |
| **Who it's for** | Larger venues and groups linking their own reporting tools (Power BI), digital menu boards, door counters, their own apps. | P5 |

---

## 6. Other connections the platform uses

| Connection | Why | Phase |
|---|---|---|
| **Square** | Card payments, payment links, online checkout, payouts | P1 |
| **Domain and website hosting** | Venue's website and online ordering on its own domain | P1 |
| **Email and SMS providers** | Receipts, bookings, waitlist, vouchers, feedback (with registered sender IDs) | P1 |
| **Google Business Profile** | Hours, menu, posts, reviews (customers-marketing.md) | P2 |
| **Bureau of Meteorology** | Weather for forecasts and the log book | P3 |
| **Public and school holidays** | Holiday dates by state | P1 |
| **Payments partner and OZEDI** | Only if payroll goes ahead (features.md, Part B) | P4 |

---

## 7. One-off imports

Unchanged from before: Settings > Import data brings across customers, menus, staff and history from other POS systems (Square POS, H&L, others by CSV), rostering apps (Deputy, Tanda, Wageloch by CSV) and accounting software. Each import shows a preview with rows to fix, then disconnects.

---

## 8. Rules for every integration

- **Only advertise what's live.** Competitors lose trust by listing integrations that don't work yet.
- **Status on one screen:** Settings > Connections shows every connection with its last sync and any error, as text and an icon.
- **Disconnecting keeps history** already sent or received.
- **The venue owns its data** and its connections; the platform never connects anything without the venue's sign-in.

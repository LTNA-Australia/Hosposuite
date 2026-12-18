# Venue Areas: How the Platform Fits a Real Venue

A pub isn't one till. It's a front bar, a bistro, a kitchen with a grill and a fryer, maybe a bottle shop, a function room and an office out the back. Each part has its own menu, prices, printers, staff, stock and opening hours. **Areas** let the platform match that.

_Last updated: 18 Dec 2026_

---

## 1. What an area is

An area is any part of the venue that sells, makes or manages something. Every venue gets an **Admin** area automatically. Everything else is added from a template and can be renamed, split, merged, paused or archived.

Each area decides:
- what the tills and screens in it show
- which menu and prices apply
- where dockets print
- which stock gets used up when something sells
- which staff are rostered there and what training they need
- how its sales are split in reports and in the venue's accounting software

Devices belong to an area. A tablet set to "Front Bar" opens on the drinks grid with tabs; the same tablet set to "Bistro" opens on the table map.

---

## 2. Area types

| Type | Examples | What it has by default |
|---|---|---|
| **Admin** | Office, Back office | Web dashboard, settings, reports, cash-up, approvals. No till. Can't be deleted. |
| **Bar** | Front bar, Lounge bar, Sports bar, Beer garden bar, Pool bar, Cocktail bar | Fast counter mode, tabs, drinks first, quick cash, liquor rules, RSA check |
| **Dining** | Bistro, Restaurant, Dining room, Café, Terrace, Breakfast room | Table map, seats and courses, bookings, kitchen routing, QR ordering |
| **Kitchen** | Main kitchen, Pizza oven, Pastry, Coffee station | Kitchen screens by station, prep lists, food safety records, labels. A production area: it makes, it doesn't sell. |
| **Bottle shop** | Bottle shop, Drive-through | Barcode scanning, ID prompts, packaged liquor hours, case pricing |
| **Functions** | Function room, Private dining, Marquee | Function tabs with limits, minimum spend, set menus, run sheets |
| **Front desk** | Reception (hotels, motels, pubs with rooms) | Room charges, room enquiry, check-in list, guest messages |
| **Online** | Website ordering, QR ordering, Uber Eats, DoorDash | No physical till. Orders route into the right kitchen and bar. |
| **Custom** | Kiosk, Merch stand, Pop-up bar, Golf club pro shop | Starts blank; the venue picks which features to switch on |

---

## 3. Starting templates

Setup asks "What kind of venue are you?" and creates the areas below. The owner can change anything afterwards.

| Venue type | Areas created |
|---|---|
| **Pub** | Admin, Front bar, Lounge bar, Bistro, Kitchen, Bottle shop, Online |
| **Hotel with restaurant** | Admin, Restaurant, Bar, Kitchen, Front desk, Functions, Online |
| **Restaurant** | Admin, Dining room, Bar, Kitchen, Online |
| **Café** | Admin, Café, Coffee station, Kitchen, Online |
| **Club** | Admin, Bar, Bistro, Kitchen, Functions, Online |

---

## 4. Area settings

| Setting | Details | Phase |
|---|---|---|
| **Name and short code** | "Lounge Bar", "LB". The code prints on dockets ("LB T4") so the kitchen knows where food goes. | P1 |
| **Type** | Sets the defaults above. Changing type keeps history. | P1 |
| **Trading hours** | Per day, plus public holiday hours. Tills outside hours show "Lounge Bar is closed" and need a manager to open. | P1 |
| **Liquor hours** | Can differ from trading hours (bottle shop to 11pm, beer garden to 10pm under licence conditions). The till won't ring up liquor outside them without a manager PIN and reason. | P3 |
| **Menu and price level** | Each area picks menus and a price level. A pint can be $11 in the front bar and $12 in the lounge. Happy hour (4pm to 6pm, bar only) is a price level on a timer. | P1 |
| **Weekend and public holiday surcharge** | On or off per area, applied whatever the payment method. | P1 |
| **Floor plan** | Tables, seats, sections and server zones (dining, bar and functions areas). | P1 |
| **Docket routing** | Where each item category goes. A pint ordered at Bistro Table 6 prints at the bar as "BIS T6"; the parmi goes to the grill station screen. | P1 |
| **Kitchen stations** | Grill, Fryer, Pans, Larder, Pizza, Pastry, Pass. Each has its own screen or printer. | P1 |
| **Devices** | Tills, handhelds, printers, kitchen screens, card readers and cash drawers assigned here. | P1 |
| **Cash drawers and floats** | Default float per drawer ($300 front bar, $200 bistro). | P1 |
| **Stock location** | Sales use up stock from this area's location (bar cool room, cellar, kitchen dry store, walk-in freezer). | P2 |
| **Roster department** | Staff are rostered to an area; labour cost reports by area. | P3 |
| **Required training** | Who can work here. Bar, bottle shop and functions need a current RSA; kitchen needs food handler training. The roster warns and the till can block. | P3 |
| **Accounting mapping** | Income accounts and a tracking category per area (Xero tracking category "Area: Bistro") so the venue's books split sales the same way. | P1 |
| **Receipts** | Header, footer and logo per area (the bottle shop receipt can show licence details and a "no sale to minors" line). | P1 |
| **Targets** | Sales target and wage % target per area, shown on Home and in insights. | P3 |
| **Seasonal on or off** | Pause the beer garden in winter. Paused areas hide from tills and rosters but keep their history. | P1 |

---

## 5. Staff and areas

- **Roles** say what someone can do (server, bartender, chef, supervisor, manager, owner).
- **Areas** say where they can do it. A bartender can be limited to the front bar and lounge; a supervisor can cover every selling area.
- A staff member signing in on a till in an area they're not set up for sees "You're not set up for Bottle shop. Ask a manager." A manager can allow it for one shift.
- The roster is built by area, so the bistro manager can roster the bistro without touching the bar.
- The staff app shows each shift's area: "Sat 5pm to 11pm · Lounge Bar".

---

## 6. Reports and accounting by area

- Every report filters by area: sales, items, labour, wage %, voids, discounts, tips, cash variances, waste.
- Area comparison: "Front bar is up 12% on last Saturday; bistro is down 6%."
- Kitchen sales are worked out from the items it made, so a kitchen's food cost % can be seen even though it sells nothing directly.
- Daily sales go to the venue's accounting software split by area (see integrations.md).

---

## 7. Feature map: which areas use what

**Main** = where the feature mainly lives or is set up. **Yes** = also shows up there. Blank = not used.

### POS (pos-system.md)

| Feature | Admin | Kitchen | Bar | Dining | Bottle shop | Functions | Front desk | Online | Staff app |
|---|---|---|---|---|---|---|---|---|---|
| Staff PIN and card login | Yes | Yes | Main | Main | Main | Main | Main | | |
| Counter / quick sale | | | Main | Yes | Main | Yes | Yes | | |
| Tables, seats and courses | Yes | | Yes | Main | | Yes | | | |
| Tabs and open bills | | | Main | Yes | | Main | Yes | | |
| Card and cash payments | Yes | | Main | Main | Main | Main | Main | Yes | |
| Kitchen screen and dockets | Yes | Main | Yes | Yes | | Yes | | Yes | |
| End of shift and cash-up | Main | | Yes | Yes | Yes | Yes | Yes | | |
| "Today" notices | Main | Yes | Yes | Yes | Yes | Yes | Yes | | Yes |
| Online and QR ordering | Yes | Yes | Yes | Yes | | | | Main | |
| Loyalty and customer lookup | Yes | | Yes | Main | Yes | | Yes | Yes | |
| Bookings | Yes | | | Main | | Yes | Yes | Yes | |
| Room charges | Yes | | Yes | Yes | | | Main | | |
| POS reports | Main | | | | | | | | |

### Food safety and prep (food-safety-and-prep.md)

| Feature | Admin | Kitchen | Bar | Dining | Bottle shop | Functions | Front desk | Online | Staff app |
|---|---|---|---|---|---|---|---|---|---|
| Allergen list per ingredient and item | Main | Yes | | | | | | | |
| Allergy warnings on orders | | Yes | Yes | Main | | Yes | Yes | Yes | |
| Allergy alert on dockets and screens | | Main | Yes | | | | | | |
| Allergen menu and filters | Yes | | | Yes | | Yes | | Main | |
| Temperature and cleaning records | Yes | Main | Yes | | Yes | | | | Yes |
| Prep lists | Yes | Main | Yes | | | Yes | | | |
| Food labels | | Main | Yes | | | | | | |
| Council inspection pack | Main | Yes | | | | | | | |

### Operations (operations.md)

| Feature | Admin | Kitchen | Bar | Dining | Bottle shop | Functions | Front desk | Online | Staff app |
|---|---|---|---|---|---|---|---|---|---|
| Manager's log book | Main | | | | | | | | Yes |
| Opening and closing checklists | Yes | Yes | Main | Yes | Yes | Yes | Yes | | Yes |
| RSA register and liquor licence details | Main | | Yes | Yes | Yes | Yes | | | Yes |
| Refusals and incident registers | Yes | | Main | Yes | Main | Yes | Yes | | Yes |
| ID check prompts | | | Yes | | Main | Yes | | Yes | |
| Maintenance requests | Main | Yes | Yes | Yes | Yes | Yes | Yes | | Yes |
| Asset register and servicing | Main | | | | | | | | |

### Functions (functions-events.md)

| Feature | Admin | Kitchen | Bar | Dining | Bottle shop | Functions | Front desk | Online | Staff app |
|---|---|---|---|---|---|---|---|---|---|
| Enquiries, quotes, deposits | Main | | | | | Yes | Yes | Yes | |
| Function sheets and run sheets | Yes | Yes | Yes | | | Main | | | Yes |
| Function bar tab and minimum spend | Yes | | Yes | | | Main | | | |
| Dietary lists | Yes | Main | | | | Yes | | Yes | |

### Money (money-handling.md)

| Feature | Admin | Kitchen | Bar | Dining | Bottle shop | Functions | Front desk | Online | Staff app |
|---|---|---|---|---|---|---|---|---|---|
| Floats, cash drops and cash-up | Main | | Yes | Yes | Yes | Yes | Yes | | |
| Safe, banking and petty cash | Main | | | | | | | | |
| Tip prompts | | | Yes | Main | | Yes | | Yes | |
| Tip sharing | Main | | | | | | | | Yes |
| Fraud alerts | Main | | | | | | | | |

### Customers and marketing (customers-marketing.md)

| Feature | Admin | Kitchen | Bar | Dining | Bottle shop | Functions | Front desk | Online | Staff app |
|---|---|---|---|---|---|---|---|---|---|
| Gift vouchers | Yes | | Yes | Yes | Yes | | Yes | Main | |
| Google Business Profile sync | Main | | | | | | | Yes | |
| QR call waiter and ask for the bill | | | Yes | Main | | Yes | | Yes | |
| Waitlist texts | Yes | | Yes | Main | | | | | |
| Feedback after a visit | Main | | | Yes | | Yes | | Yes | |

### Insights (insights.md)

| Feature | Admin | Kitchen | Bar | Dining | Bottle shop | Functions | Front desk | Online | Staff app |
|---|---|---|---|---|---|---|---|---|---|
| Sales forecasts | Main | Yes | Yes | Yes | Yes | Yes | | | |
| Menu performance | Main | Yes | Yes | Yes | | | | | |
| Plain-language insights | Main | | | | | | | | Yes |

### Staff (staff-management.md)

| Feature | Admin | Kitchen | Bar | Dining | Bottle shop | Functions | Front desk | Online | Staff app |
|---|---|---|---|---|---|---|---|---|---|
| Rostering by area | Main | | | | | | | | Yes |
| Clocking in | Yes | Yes | Yes | Yes | Yes | Yes | Yes | | Main |
| Timesheets and approvals | Main | | | | | | | | Yes |
| Training and courses | Yes | | | | | | | | Main |
| Document library | Yes | | | | | | | | Main |

### Stock (stocktake.md)

| Feature | Admin | Kitchen | Bar | Dining | Bottle shop | Functions | Front desk | Online | Staff app |
|---|---|---|---|---|---|---|---|---|---|
| Stock items, recipes and costs | Main | Yes | Yes | | Yes | | | | |
| Stocktake counts | Yes | Main | Main | | Main | | | | |
| Waste logging | Yes | Main | Main | Yes | Yes | Yes | | | |
| Ordering and receiving | Main | Yes | Yes | | Yes | | | | |

---

## 8. Rules

- Every venue has exactly one Admin area. It can be renamed but not deleted.
- An area can't be deleted once it has sales; it can be archived. Archived areas stay in reports.
- Moving a device to another area takes effect after the current shift closes, so open tabs don't jump areas.
- An item can be on several areas' menus with different prices; its recipe and stock use stay the same.
- Multi-venue groups see areas per venue. Group reports can roll up by area type ("all bistros").

---

## 9. Screens needed

| Screen | Where |
|---|---|
| Areas list (name, type, devices, status) with Add area | Settings > Areas |
| Area detail with tabs: General, Hours, Menus and prices, Floor plan, Routing, Devices, Stock, Staff, Accounting | Settings > Areas |
| Venue type picker during setup | Onboarding |
| Area switcher on a till (manager only) | POS |
| Area filter on every report and on Home | Dashboard |

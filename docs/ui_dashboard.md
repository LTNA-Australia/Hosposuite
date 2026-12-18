# Dashboard: UI Plan

Plan for the platform's main dashboard: the web app venue owners, managers and admins use to run every sub-app (POS, Website, Staff, Operations, Functions, Money and more). Built from the module files (see README.md), the brand tokens supplied for the project (LTNA's for now; to be replaced once the new company has its own brand) and the taste skill's design rules.

_Last updated: 30 Nov 2026 (refined: flat panels, no colour badges, real icons)_

---

## 1. Design rules

These win over everything else in this plan.

1. **One surface level.** Panels sit on the page ground. Nothing inside a panel gets its own box: no cards in cards, no tinted boxes, no boxed list items. Inside a panel, separate things with 1px hairlines and space.
2. **No colour badges.** Status is plain text with an icon (for example "Online" with a check-circle). Things that need action use darker text and a warning icon, not a red or amber pill.
3. **Mostly neutral.** The interface is 90 to 95% neutral. Orange is the one accent: the primary button, links, the active nav marker, the focus ring and today's data in charts.
4. **One primary button per view.** Every other button is secondary (white with a hairline border) or a text link.
5. **Real icons.** Lucide icons at 16 to 20px, 1.75px stroke. Real partner logos (Square, Xero, MYOB) in their own colours.
6. **Readable text.** Nothing under 13px. Labels 13px/500, body 14px, sentence case everywhere, no tracked capitals.
7. **No em dashes** in any UI copy. Use commas, colons or "to" for ranges ("7:00 to 15:00", "30 Nov to 6 Dec").
8. **Plain labels.** "Pay run", "Wage to sales", "Tax withheld (PAYG)". Buttons are a verb and an object ("Add item", "Publish roster").

---

## 2. Who uses it

| Role | Sees | Main jobs |
|---|---|---|
| **Owner** | Everything | Check numbers, approve pay runs, change settings |
| **Manager** | Home, POS, Website & Ordering, Customers, Bookings, Staff, Stock, Reports | Menus, rosters, timesheets, stock, daily running |
| **Bookkeeper / admin** | Home (finance only), Finance, Reports | Payroll, super, bills, BAS |
| **Staff** | No dashboard | Staff app and POS only |

Menu items a role can't use are hidden, not greyed out.

---

## 3. Brand tokens

Token names follow shadcn/ui conventions, so the dashboard can be built with **shadcn/ui + Tailwind**.

### Core brand
| Token | Hex | Use |
|---|---|---|
| `--primary` | `#FF4F14` | Active nav marker, focus ring, today's bars in charts, notification dot. Not for small text on white. |
| `--navy` | `#0F3054` | Page titles, avatar initials, icons on white |
| `--navy-deep` | `#0B2647` | Sidebar, mobile header, toast |

### Orange variants
| Token | Hex | Use |
|---|---|---|
| `primary-strong` / `primary-ink` | `#B82B00` | Primary buttons (white text), text links on white |
| `primary-strong-hover` | `#992400` | Primary button hover |
| `primary-on-dark` | `#FF4F14` | Active nav icon on navy-deep (4.6:1), toast link |
| `primary-on-tint` | `#FF8852` | Orange text on translucent tints over dark (rarely needed) |

### Neutrals
| Token | Hex | Use |
|---|---|---|
| `background` | `#FFFFFF` | Panels, top bar |
| `portal.panel` | `#F8FAFC` | Page ground behind panels |
| `foreground` | `#172135` | Body text, status that needs action |
| `muted-foreground` | `#475569` | Labels, meta, normal status |
| `secondary` | `#F1F5F9` | Avatar circles, progress tracks |
| `border` | `#E2E8F0` | Panel borders and hairlines |
| `input` | `#65758B` | Form input borders |
| `portal.callout` | `#FFF4EF` | Not used in the dashboard (would add a tinted box) |

### Error colour
`destructive` `#B91C1C` is used only for form error text and error input borders. Success and warning colours are not used: status is text and an icon.

### Chart colours
Today or current period: `--primary`. Comparison period: `#CBD5E1`. Bars only, no gradients.

---

## 4. App shell

```
┌───────────────┬──────────────────────────────────────────────────────┐
│ Logo          │ [Venue ▾]  [Search…]                      🔔  (Z) Zac ▾ │  top bar: white, hairline under
│               ├──────────────────────────────────────────────────────┤
│ Home          │  Page title                       [Secondary] [Primary] │
│ POS           │  Sub-line                                               │
│ Website       │  Tab  Tab  Tab                                          │
│ Customers     │  ───────────────────────────────────────────────────── │
│ Bookings      │  ┌ panel ───────────────────────────────────────────┐  │
│ Staff         │  │ rows separated by hairlines, no inner boxes      │  │
│ Stock         │  └──────────────────────────────────────────────────┘  │
│ Finance       │                 page ground #F8FAFC                     │
│ Reports       │                                                        │
│ Settings      │                                                        │
│ Help          │                                                        │
└───────────────┴──────────────────────────────────────────────────────┘
```

- **Sidebar:** navy-deep, 248px. Icons and labels white at 70%. Active item: 3px orange bar on the left edge, orange icon, white label at 100%, weight 600. No tinted highlight box.
- **Top bar:** venue switcher (only with more than one venue), search, notifications bell with an orange dot, avatar and name.
- **Page header:** title 24/700 navy, sub-line 14 muted, buttons on the right (one primary at most).
- **Tabs:** text only, active tab in foreground weight 600 with a 2px orange underline, hairline under the row.
- **Content:** 1128px wide at 1440, 32px from the sidebar, panels 24px apart, 12px radius, 1px border, no shadow.

### Responsive
| Width | Layout |
|---|---|
| ≥ 1280px | Full sidebar + content |
| 768 to 1279px | Icon-only sidebar |
| < 768px | Navy header with venue name and bell; bottom bar with Home, POS, Staff, Reports, More |

---

## 5. Navigation and phases

Apps appear in the sidebar only once their phase ships and the venue's plan includes them.

| Sidebar item | Icon (Lucide) | Phase | Tabs |
|---|---|---|---|
| Home | house | P1 | none |
| POS | store | P1 | Menu, Modifiers, Floor plan, Devices, Kitchen routing, Discounts, Tills, Payments, Receipts |
| Website & Ordering | globe | P1 / P2 | Website, Domain, Online ordering, QR ordering, Delivery (P3) |
| Customers | users-round | P2 | Customers, Loyalty, Gift cards, Campaigns (P3), Memberships (P5) |
| Bookings | calendar-days | P3 | Calendar, Bookings, Deposits, Waitlist |
| Staff | id-card | P1 / P3 | Team, Roster, Timesheets, Requests, Onboarding, Certificates, Messages |
| Stock | package | P2 | Inventory, Recipes, Suppliers and orders, Stocktakes, Wastage, Transfers |
| Operations | clipboard-list | P2 / P3 | Log book, Checklists, Liquor, Maintenance, Food safety, Prep |
| Functions | party-popper | P3 | Enquiries, Calendar, Packages, Spaces |
| Money | wallet | P1 / P2 / P3 | Cash-ups, Safe and banking, Tips, Fraud alerts |
| Payroll (on hold) | banknote | P4 | Pay runs, Pay settings, Super, ATO (STP) |
| Reports | chart-column | P1 / P3 | Sales, Items, Labour, Tips, Payments, Insights, Menu performance, Forecasts, Custom |
| Settings | settings | P1 | Business and venues, Areas, Users and roles, Connections, Import data, Hardware, Subscription, Security and audit log |

---

## 6. Home screen

```
Good afternoon, Zac                                           [Today ▾]
The River Café, Monday 30 November
┌ Sales        │ Orders       │ Average order │ Wage to sales ┐   one panel, hairline dividers
│ $2,340       │ 148          │ $15.80        │ 27%           │
│ Up 12% on…   │ Up 6% on…    │ Down 2% on…   │ Target 30%    │
└──────────────┴──────────────┴───────────────┴───────────────┘
┌ Sales by hour (today vs last Monday) ┐ ┌ Needs your attention   6 ┐
│ bars                                 │ │ 4 timesheets to approve › │
│                                      │ │ ─────────────────────────│
└──────────────────────────────────────┘ └──────────────────────────┘
┌ On shift now           View roster ┐ ┌ Devices              Manage ┐
│ (JM) Jess Morgan      ✓ On shift   │ │ 🖥 Front counter POS ✓ Online │
│ (TN) Tom Nguyen       ⚠ Late 12 min│ │ 🖨 Kitchen printer   ⚠ Offline│
└────────────────────────────────────┘ └─────────────────────────────┘
```

| Section | Shows | Phase |
|---|---|---|
| Today's numbers | Sales, orders, average order, wage to sales against the owner's target | P1 (wage % P3) |
| Sales by hour | Today vs the same day last week | P1 |
| Needs your attention | One list of pending actions across apps, each row opens the right screen | P1, grows each phase |
| On shift now | Who's in, late, on break or not clocked in | P1 / P3 |
| Devices | POS terminals, readers, printers and kitchen screens, online or offline | P1 |
| Later additions | Top items, live online orders (P2), bookings today (P3), next pay run and super due (P4) | P2 to P4 |

The mobile Home stacks the same content: a 2 by 2 number panel, the attention list and an "on shift" row of avatars.

---

## 7. Screens per app

All screens follow the design rules: one panel level, rows and hairlines inside, status as text and an icon.

### POS
| Screen | Layout |
|---|---|
| Menu | One panel: categories in a left column (active category has the orange edge marker), divider, then search, filters and the items table (item, price, modifiers, station, sold today, status, row menu). Item editing opens a side drawer. |
| Modifiers | Table of modifier groups; editing in a side drawer |
| Floor plan | Canvas editor for tables by area |
| Devices | Table of devices with type icon, name, status, last seen; "Pair device" primary button |
| Kitchen routing | Table: categories by station or printer |
| Discounts | Discount list, plus weekend and public holiday surcharge rules that apply to every payment method (card surcharges are banned) |
| Tills | Cash-up history, float settings, variances |
| Payments | Square connection row, tipping options, gift card settings |
| Receipts | Header and footer fields beside a live receipt preview |

### Website & Ordering
Website pages and look, domain with DNS check, online ordering hours and cut-offs, QR codes per table, delivery zones and dispatch (P3).

### Customers
Customer table with search and filters, profile in a side drawer (orders, spend, points, consent), loyalty rules, gift cards, campaigns (P3).

### Bookings
Day and week calendar, covers per time slot, booking drawer (name, phone, covers, notes, deposit), waitlist.

### Staff
| Screen | Layout |
|---|---|
| Team | Staff table; profile drawer with details, role and pay level, onboarding, certificates, documents |
| Roster | Labour panel (labour cost, forecast sales, wage to sales, target bar, warnings count) above one grid panel: staff down the side, days across, shifts as plain text ("7:00 to 15:00" with the area under it). No coloured shift blocks. A warning icon marks a shift that breaks a rule; the reasons are listed at the foot of the grid. Open shifts sit in their own row with times in orange link text. |
| Timesheets | Rostered vs actual per shift, flags as text and icon, bulk approve, "Export to payroll" (Xero Payroll, MYOB, Employment Hero or CSV) while payroll is on hold |
| Requests | Leave, swaps and availability as rows with Approve and Decline |
| Onboarding | Invite staff, progress per person, chase incomplete steps |
| Certificates | Expiry list sorted by soonest |
| Messages | Announcements to all staff or a group |

### Stock
Inventory table (on hand, par level, status), recipes with costing, suppliers and purchase orders, stocktake mode for tablets, wastage log, transfers.

### Payroll (on hold)

Kept for when payroll is decided. Bills, Banking and BAS have been removed: venues keep their accounting software.

| Screen | Layout |
|---|---|
| Pay runs | Step indicator on the page ground (Review timesheets, Check pay, Approve, Pay, Lodge STP), a totals panel (gross, tax withheld, super, net), then the employees table. Pays to check are listed as a line with a warning icon at the top of the table, not in a tinted box. |
| Pay settings | Award, classification, rate, tax (TFN), super fund, bank details per employee |
| Super | Contributions per pay run, Payday Super deadline, failed or rejected payments |
| ATO (STP) | Lodgement history and status |

Anything that moves money or lodges with the ATO uses a confirm dialog that restates the amount and recipients and asks the user to type a word to confirm.

### Reports
Report picker, filter row (venue, date range, compare to), chart and table in one panel, export CSV or PDF.

### Settings
- **Connections** is one panel of rows: logo or icon, name, one-line description, status (text and icon), last sync, one button. Rows: Square, Accounting (Xero, MYOB or QuickBooks), Payroll export, Google Business Profile, Uber Eats, DoorDash, a booking platform, the domain; the payments partner and OZEDI only if payroll goes ahead. Only a connection that's required gets the primary "Connect" button; the rest are secondary.
- **Accounting mapping** opens from the Accounting row: platform categories on the left, the venue's accounts on the right, tracking category per area (integrations.md).
- **No other POS or rostering connections.** Those are import-only.
- **Areas** lists the venue's areas (name, type, devices, status) with an area detail page (venue-areas.md).
- **Import data** is one panel of sources (Xero, MYOB, Square POS, another POS by CSV, a rostering app by CSV), each with an Import button, then a "Recent imports" table (date, source, what came across, records, result). Each import goes Choose source, Connect or upload, Preview, Import. The preview shows totals (found, ready, need a fix, duplicates merged), the rows that need a fix with Fix and Skip, and a sample of ready rows; the primary button names the count ("Import 409 customers"). A "Download CSV templates" button sits in the page header. Imports are one-off: the platform reads the data, shows a preview with rows to fix, then disconnects.

---

## 8. Components

Built in Penpot under "01 Components" and saved to the file's library.

| Component | Notes |
|---|---|
| Buttons | Primary (primary-strong), primary with icon, secondary (white, hairline), hover, focus ring, text link |
| Status | Text with icon: OK (check-circle, muted), Needs attention (triangle-alert, foreground, 600), Offline (wifi-off, foreground, 600), Waiting (clock, muted), Not connected (circle, muted), Done (check, muted) |
| Inputs | Default, focus (2px orange), error (red border and message under the field), search |
| Number strip | One panel split by vertical hairlines: label, figure, comparison line |
| Sidebar items | Active and default |
| List row | Title, meta line, chevron, hairline under |
| Empty state | Inside its panel: icon, heading, one line, one primary button |
| Confirm dialog | For money and ATO actions; the only element with a shadow |
| Toast | Navy-deep, check icon, message, Undo link |

---

## 9. States to design for every screen

- **Loading:** skeleton lines for tables and numbers, not spinners.
- **Empty:** one icon, one line, one primary action.
- **Error:** plain-language message and a retry button; never raw error codes.
- **Offline device:** a line at the top of the page with the wifi-off icon; cached data still shows.
- **No permission:** the page isn't in the menu; direct links show "You don't have access. Ask the owner."
- **Setup incomplete:** Home shows the setup checklist until menu, staff, Square and devices are done.

---

## 10. Accessibility and usability

- Text contrast follows the token rules; nothing under 13px.
- Visible orange focus ring on every interactive element; full keyboard navigation.
- Tap targets at least 44 by 44px on tablet and phone.
- Australian formats: 30 Nov 2026, $1,234.50, times per venue time zone.
- Never rely on colour alone; every status has words.

---

## 11. First onboarding flow

1. Business details and venue
2. Bring your data across (import from Square, H&L, Xero, MYOB or a CSV)
3. Connect Square
4. Check your menu (review what was imported)
5. Add your staff
6. Pair devices
7. Set up the website and domain
8. Go-live check

Shown on Home as one panel: progress bar, then one row per step. Done steps show a check; the current step shows an orange number and the primary button; later steps show a "Start" link.

---

## 12. Build order (UI)

| Phase | Screens |
|---|---|
| **P1** | App shell, Home, setup checklist, POS (Menu, Modifiers, Floor plan, Devices, Kitchen routing, Discounts, Tills, Payments, Receipts), Website, Staff (Team and clock-in), Reports (Sales, Items), Settings |
| **P2** | Online and QR ordering, Customers, Loyalty, Gift cards, Stock basics, more Home sections |
| **P3** | Roster, Timesheets, Requests, Onboarding, Certificates, Messages, Bookings, Delivery, staff import, timesheet CSV export (on the Timesheets tab) |
| **P4** | Pay runs, Super, ATO, Bills |
| **P5** | Banking, BAS, Memberships, multi-venue views |

---

## 13. Penpot file

File "Dashboard", page "Dashboard":

| Board | Contents |
|---|---|
| 00 Foundations · Colours and type | Brand colours, error colour, Inter type scale |
| 01 Components | Buttons, status, inputs, number strip, sidebar items, list row, empty state, confirm dialog, toast |
| 10 Home · Desktop 1440 | Home |
| 11 Home · Mobile 390 | Home on a phone |
| 12 Home · New venue setup | Setup checklist |
| 20 POS · Menu | Menu |
| 30 Staff · Roster | Roster |
| 40 Finance · Pay run | Pay run, step 2 |
| 50 Settings · Connections | Connections |
| 51 Settings · Import data | Import sources and recent imports |
| 52 Settings · Import preview | Preview step: totals, rows that need a fix, sample of rows ready to import |

Still to design: Website & Ordering, Customers, Bookings, Stock, Reports, tablet layout.

---

## 14. Open decisions

- **Font:** Inter is used in the designs; confirm it as the brand font.
- **Dark mode:** not planned for launch.
- **Payments partner:** pending (see `features.md` B10); it affects the "Pay" step in pay runs.

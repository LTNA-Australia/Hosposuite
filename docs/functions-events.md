# Functions and Events: Features

Weddings, birthdays, wakes, work Christmas parties, sporting club presentations, conferences in the hotel. Functions are big money for pubs and hotels, and they're usually run on email threads, a spreadsheet and a printed function sheet. This module takes a function from first enquiry to the final bill.

_Last updated: 18 Dec 2026_

---

## Key

**Phases:** **P3** first release · **P5** advanced

**Areas:** mostly Functions and Admin, with the Kitchen and Bar doing the work on the day (see venue-areas.md)

---

## 1. Spaces and packages

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Function spaces** | Each space (Function room, Private dining, Beer garden, Whole venue) with capacity seated and standing, layouts (banquet, long tables, theatre, cocktail), photos, room hire fee. Spaces can combine ("Function room + Terrace"). | Admin | P3 |
| **Minimum spend** | By space, day and time (Saturday night $3,000, Sunday lunch $1,200). Room hire can be waived when the minimum is met. | Admin | P3 |
| **Food packages** | Set menus per head: 2 or 3 course alternate drop, shared platters, canapé packages by the hour, kids' meals, dietary versions. Built from menu items so allergens and costs carry through. | Admin | P3 |
| **Beverage packages** | 3, 4 or 5 hour packages per head, bar tab with a limit, or cash bar. Each package lists the drinks included. | Admin | P3 |
| **Add-ons** | AV, cake service fee, extra hours, security, DJ, decorations, late finish. | Admin | P3 |
| **Package pricing rules** | Price per head with minimum numbers, child prices, public holiday surcharge (applied whatever the payment method). | Admin | P3 |

---

## 2. Enquiry to confirmed booking

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Enquiry form** | On the venue's website: date, time, guests, occasion, space, budget, contact. Lands in the functions list. Phone and walk-in enquiries entered by staff. | Online, Admin | P3 |
| **Pipeline** | Enquiry, Quoted, Tentative, Confirmed, Completed, Lost. Status as text and icon. Lost asks why (price, date taken, no reply) for reports. | Admin | P3 |
| **Date holds** | A tentative booking holds the space until a set date. A reminder goes to the organiser before it lapses; then the hold is released. | Admin | P3 |
| **Clash check** | A space can't be double-booked; restaurant bookings that would clash with a whole-venue function are blocked. | Admin | P3 |
| **Quote** | Built from spaces, packages and add-ons. Sent as a web link and PDF with the venue's branding, terms and cancellation policy. | Admin | P3 |
| **Online accept** | The organiser accepts the quote, ticks the terms and pays the deposit in one go. Name, time and IP of acceptance are recorded. | Online | P3 |
| **Templates** | Email and text templates for each step (quote sent, deposit reminder, final numbers due, thank you). | Admin | P3 |

---

## 3. Deposits and payments

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Deposit schedule** | For example 25% to confirm, balance 7 days before. Venue sets its own rules. | Admin | P3 |
| **Pay by link** | Deposits and balances paid by a Square payment link; money goes straight to the venue's Square account. | Online | P3 |
| **Reminders** | Automatic before each due date; overdue payments show on Home. | Admin | P3 |
| **Deposits held until the event** | Deposits go to the venue's accounting software as money received in advance, then become sales on the day (integrations.md). | Admin | P3 |
| **Refunds by policy** | Cancelling shows what the policy allows ("Cancelled 20 days out: deposit refunded less $200"); manager confirms. | Admin | P3 |

---

## 4. Planning the function

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Final numbers deadline** | Reminder to the organiser to confirm guest numbers (for example 7 days before). Changes after that need a manager. | Admin | P3 |
| **Guest dietary form** | A link for the organiser to list guests with dietary needs and allergies. These go to the kitchen with the allergen checks from food-safety-and-prep.md, and are deleted a set time after the event. | Online, Kitchen | P3 |
| **Seating plan** | Tables and guest names for weddings and formal dinners, with dietary marks per seat. | Functions | P5 |
| **Function sheet** | One page: organiser, times, space and layout, run sheet, menu, drinks package, dietaries, add-ons, staff, notes. Printed or shown on screens in the kitchen and bar. | Functions, Kitchen, Bar | P3 |
| **Run sheet** | Timeline: 6:00pm arrival canapés, 7:00pm entrée, 7:45pm speeches, 8:15pm mains, 9:30pm cake. The function manager starts each course from a tablet, which fires it to the kitchen screen. | Functions, Kitchen | P3 |
| **Prep and ordering** | Confirmed functions add to prep lists and stock order suggestions for that day. | Kitchen | P3 |
| **Staffing** | Functions show on the roster with suggested staff numbers from the venue's own ratio (for example 1 server per 20 guests for table service). | Admin | P3 |

---

## 5. On the day

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Function tab** | Opened automatically on the day in the Functions area. Bar staff add drinks to it from any till. | Functions, Bar | P3 |
| **Tab limit alerts** | At 80% of the limit, the function manager gets an alert; going over needs the organiser's OK, recorded with their name. Switch to cash bar with one tap. | Functions, Bar | P3 |
| **Package drinks tracking** | Drinks on a package ring up at $0 against the package, so stock still comes out and the venue sees what the package really cost. | Bar | P3 |
| **Minimum spend tracker** | Live: "$2,410 of $3,000 minimum spent." Shortfall added to the final bill if the venue's terms say so. | Functions | P3 |
| **Guests paying their own** | Guests can buy their own drinks against a separate cash bar at the same time as a package. | Bar | P3 |

---

## 6. Final bill and after

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Final bill** | Packages, bar tab, add-ons, minimum spend shortfall, less deposits paid. Sent as a link the organiser pays by card. | Admin | P3 |
| **Invoice for businesses** | Invoice with ABN for company functions paid later; it goes to the venue's accounting software to chase. | Admin | P3 |
| **Thank you and feedback** | Sent the next day with a short survey (customers-marketing.md). | Online | P3 |
| **Rebook** | "Book again next year" button on the thank you email for annual events. | Online | P5 |

---

## 7. Calendar and reports

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Functions calendar** | Month and week views by space, with status as text. Restaurant bookings shown alongside so managers see the whole day. | Admin | P3 |
| **Reports** | Functions revenue by space and month, average spend per head, enquiry-to-confirmed rate, lost reasons, lead sources, deposits held. | Admin | P3 |
| **Online booking for small functions** | Guests book and pay for set packages (a birthday table for 12) without a manager quote. | Online | P5 |

---

## 8. Screens needed

| Screen | Device |
|---|---|
| Functions list (pipeline by status) and calendar | Dashboard |
| Function detail with tabs: Details, Quote, Payments, Guests and dietaries, Function sheet, Messages | Dashboard |
| Quote builder | Dashboard |
| Organiser's quote and payment page | Online |
| Run sheet with "Start course" buttons | Tablet |
| Function tab with limit and minimum spend | POS |

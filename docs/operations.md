# Venue Operations: Features

The day-to-day running of a venue that isn't selling: what happened on each shift, opening and closing the place properly, staying on the right side of the liquor licence, and getting broken things fixed. Functions and events have their own file (functions-events.md); allergens, food safety and prep are in food-safety-and-prep.md.

_Last updated: 18 Dec 2026_

---

## Key

**Phases:** **P1** MVP · **P2** online and customers · **P3** staff and operations · **P5** advanced

**Areas:** Admin, Kitchen, Bar, Dining, Bottle shop, Functions, Front desk, Online, Staff app (see venue-areas.md)

---

## 1. Manager's log book

### Why it matters
Most venues run on a paper diary or a group chat. Things get lost between managers: the guest who complained, the keg that's nearly out, the staff member who went home sick, the fridge making a noise. The log book is one place for the handover, with the numbers filled in automatically.

| Feature | Details | Area | Phase |
|---|---|---|---|
| **One entry per shift** | Each shift (or day, venue's choice) gets an entry, by area or venue-wide. | Admin | P2 |
| **Filled in automatically** | Date, weather, sales so far against the same day last week, covers, bookings, functions on, staff on and wage %, voids and discounts, cash variance. The manager only writes what the numbers don't say. | Admin | P2 |
| **Note categories** | Guest feedback, Incident, Staff, Maintenance, Stock, Cash, Bookings and functions, General. Category is text and an icon, not a colour. | Admin | P2 |
| **Photos and files** | Photo of a broken glass washer, a delivery docket, a guest's note. | Admin, Staff app | P2 |
| **Follow-ups** | Any note can be a follow-up with an owner and a due date ("Call the guest back about the overcooked steak, Jo, by Monday"). Open follow-ups show on Home until done. | Admin | P2 |
| **Creates other records** | A maintenance note raises a maintenance request; an incident note opens the incident register; a stock note can mark an item out of stock on the tills. | Admin | P3 |
| **Handover** | The next manager on shift sees unread notes first and taps "Read". The owner can see who has read what. | Admin, Staff app | P2 |
| **End-of-shift note required** | Optional setting: the day can't be closed on the POS until the closing manager adds a note, even if it's "Quiet night, nothing to report". | Admin | P2 |
| **Locked after 24 hours** | Notes can be edited for 24 hours; after that, changes are added as comments so the record stays honest. Full history kept. | Admin | P2 |
| **Search and filters** | By date, area, category, person, word ("glass washer"). | Admin | P2 |
| **Weekly digest for the owner** | Monday email or app summary: incidents, complaints, open follow-ups, maintenance raised. | Admin | P3 |
| **Privacy prompts** | Staff notes are visible to managers only. The form reminds managers not to write health details or anything they wouldn't want the staff member to read. | Admin | P2 |

### Opening and closing checklists

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Checklists per area** | Bar open (fridges stocked, ice, garnishes, taps pulled through, till float counted), bar close (glass washer drained, drip trays cleaned, fridges restocked, cash dropped), kitchen close (gas off, fryers covered, cool room door shut), venue lock-up (doors, windows, alarm, lights). | Bar, Kitchen, Dining, Functions | P2 |
| **Ticked with name and time** | On a till, tablet or the staff app. Photo can be required for chosen tasks ("photo of the locked bottle shop door"). | All areas, Staff app | P2 |
| **Due times and reminders** | "Bar close checklist not finished, 25 minutes after close." Shows on the manager's phone. | Admin, Staff app | P2 |
| **Templates** | Starter checklists for pubs, restaurants and cafés, edited by the venue. | Admin | P2 |

---

## 2. Liquor compliance

### Why it matters
A licensed venue can be fined or lose trading hours for serving someone intoxicated, serving a minor, or not having staff training records ready. Victoria is first; other states follow with their own rules.

**Victorian basics the platform supports:** staff and licensees who sell or serve liquor under general, on-premises, late night and packaged liquor licences need an approved RSA course, completed within one month of first serving, and a free online RSA Refresher every 3 years to stay current. Staff can't serve alcohol until they're 18. Venues must be able to show their red line plan to Victoria Police or a Liquor Control Victoria inspector on request.

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Licence details** | Licence number, type, conditions, approved trading hours per area, licensee and responsible person, renewal date. Licence PDF stored. | Admin | P3 |
| **Red line plan** | Uploaded and available on any manager device in two taps, including offline. | Admin, Staff app | P3 |
| **Liquor hours enforced on the till** | Each area's liquor hours come from the licence. Outside them, liquor items are blocked unless a manager overrides with a reason. | Bar, Bottle shop, Dining, Functions | P3 |
| **RSA register** | Every staff member's RSA certificate number, course date, refresher due date and a photo or PDF. Staff add it in onboarding; managers verify it. | Admin, Staff app | P3 |
| **RSA reminders** | Staff and managers are reminded 60, 30 and 7 days before a refresher is due. | Staff app | P3 |
| **New starters' one month** | A new bartender without a certificate shows "RSA due by 14 Jan" from their first shift that sells liquor. | Admin | P3 |
| **Till and roster checks** | The roster warns when someone without a current RSA is rostered to the bar, bottle shop or a function with a bar. The till can warn or block (venue's choice) when they ring up liquor. Staff under 18 can't ring up liquor (date of birth from their profile). | Bar, Bottle shop, Functions | P3 |
| **ID check prompts** | Bottle shop and takeaway liquor sales prompt "Check ID if they look under 25" and record that ID was checked. No ID images are stored. | Bottle shop, Bar, Online | P3 |
| **Refusals register** | Quick entry from any till: time, area, reason (intoxicated, no ID, under 18, disorderly), short description, staff member. No photos of patrons by default. | Bar, Bottle shop, Dining, Functions | P3 |
| **Incident register** | Type (aggressive behaviour, injury, ejection, police attended, ambulance called), what happened, actions taken, CCTV camera and time, police event number, witnesses (staff). Linked to the log book. | Admin, Bar | P3 |
| **Inspector pack** | One button on a manager device: licence, red line plan, current RSA certificates for everyone on shift right now, and recent registers. | Admin, Staff app | P3 |
| **Packaged liquor delivery** | Online liquor sales need an age confirmation and an ID check on delivery. Off by default until the venue confirms its licence allows it. | Online | P5 |
| **Other states** | NSW, Queensland and South Australia rules added as venues there sign up (different RSA courses, incident registers and lockout rules). | Admin | P5 |

> Gaming (pokies, responsible gambling training) is out of scope for now. A venue with a gaming room can still add it as a custom area for sales and rostering.

---

## 3. Maintenance

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Report a problem from anywhere** | Any till, tablet or the staff app: photo, area, asset (optional), what's wrong, and how urgent: **Can wait**, **Fix today**, **Out of use now**. | All areas, Staff app | P3 |
| **Out of use switches off menu items** | Marking the fryer out of use offers to mark every fried item unavailable on the tills, QR menu and delivery apps in one tap. Same for the coffee machine and coffees. | Admin, Kitchen | P3 |
| **Status as text and icon** | Reported, Booked, Waiting on parts, Fixed, Can't fix. | Admin | P3 |
| **Asset register** | Fridges, freezers, cool rooms, coffee machine, glass washer, dishwasher, ice machine, fryers, ovens, beer system, air con, POS hardware. Make, model, serial number, supplier, purchase date, warranty end, manual (PDF) and service history. | Admin | P3 |
| **Contractors** | Refrigeration tech, plumber, electrician, beer line cleaner, pest control, fire services, coffee machine tech. Call or email from the request; the job details and photos are sent with it. | Admin | P3 |
| **Scheduled servicing** | Repeating jobs with reminders: beer line cleaning, grease trap pump-out, coffee machine service, exhaust canopy clean, fire equipment checks, electrical test and tag, pest control. | Admin | P3 |
| **Warranty check** | Reporting a fault on an asset still under warranty shows the supplier's warranty contact first. | Admin | P3 |
| **Cost and invoice photo** | Cost recorded against the asset so the owner can see repair spend. The bill itself goes to the venue's accounting software. | Admin | P3 |
| **Links to food safety** | A fridge reading out of range raises a "Fix today" request on that fridge automatically. | Kitchen | P3 |

---

## 4. Screens needed

| Screen | Device |
|---|---|
| Log book: today's entry with auto-filled numbers, notes list and Add note | Dashboard, manager app |
| Handover: unread notes and open follow-ups | Dashboard, manager app |
| Checklist runner for an area | Till, tablet, staff app |
| RSA register (staff, certificate, due date, status) | Dashboard |
| Refusal and incident quick entry | Till, manager app |
| Inspector pack | Manager app |
| Report a problem (photo first) | Till, staff app |
| Maintenance board (open requests by status) and asset detail | Dashboard |

# Customers and Marketing: Features

What brings guests back and gets new ones in. The customer database, loyalty points and memberships are in pos-system.md (section 10); this file adds gift vouchers online, Google Business Profile, table requests by QR, waitlist texts and feedback.

_Last updated: 18 Dec 2026_

---

## Key

**Phases:** **P2** online and customers · **P3** staff and operations · **P5** advanced

**Areas:** mostly Online and Admin, with Dining and Bar handling guests in person (see venue-areas.md)

---

## 1. Gift vouchers

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Sell online** | On the venue's website: pick an amount ($25 to $500) or an experience ("Dinner for two with wine, $150"). Paid through Square to the venue. | Online | P2 |
| **E-voucher** | Emailed with a QR code and a long random code. Buyer can add a personal message and choose a send date (birthday morning). | Online | P2 |
| **Print at home and physical cards** | PDF voucher to print, or physical cards sold and activated at the till. | Online, Bar, Dining | P2 |
| **Redeem at the till** | Scan or type the code. Partial use keeps the balance on the voucher. Works offline and checks when back online. | Bar, Dining, Bottle shop, Front desk | P2 |
| **Balance check** | Page where guests check their balance and expiry. | Online | P2 |
| **Australian rules built in** | Gift cards sold to customers must have at least a 3-year expiry, the expiry must be shown on the voucher, and no fees after purchase. Free promotional vouchers can have shorter expiry and are labelled as promotional. | Online, Admin | P2 |
| **Corporate orders** | 50 vouchers for a business's staff, one invoice, sent in bulk. | Admin | P3 |
| **Resend, change name, cancel** | Staff can resend lost emails; cancelling needs a manager and a reason, and refunds through Square. | Admin | P2 |
| **Vouchers owed report** | Total unused balance, by expiry month. Sales go to accounting as money owed to guests, becoming income when used. | Admin | P2 |
| **Security** | Codes can't be guessed; repeated wrong codes from one device are blocked for a while. | Online | P2 |

---

## 2. Google Business Profile sync

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Connect once** | Venue signs in with Google and picks its listing. | Admin | P2 |
| **Hours stay right** | Opening hours come from the venue's area hours. Before each public holiday, the dashboard asks "Are you open on Australia Day?" and sends special hours. | Admin | P2 |
| **Menu sync** | Menu items, prices and descriptions pushed where Google allows it. Changes on the platform update Google. | Admin | P2 |
| **Links** | "Order online" and "Book a table" links point to the venue's own ordering and bookings, not a third party. | Online | P2 |
| **Temporarily closed** | One switch on the dashboard for renovations or floods. | Admin | P2 |
| **Posts** | Post specials and events (trivia Thursday, a Melbourne Cup lunch) to Google from the dashboard. | Admin | P3 |
| **Reviews** | Google reviews shown in the dashboard; reply from there. New low-rated reviews flagged on Home. | Admin | P3 |
| **Other listings** | Apple Business Connect and similar added later. | Admin | P5 |

---

## 3. QR at the table: call staff and ask for the bill

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Table QR code** | Each table's code (from QR ordering in pos-system.md) also opens these buttons, no app or account needed. | Dining, Bar, Functions | P2 |
| **Call staff** | Guest picks a reason: Ready to order, More drinks, Water, Need help. | Dining, Bar | P2 |
| **Ask for the bill** | Shows the bill on the guest's phone with Pay now (Square), Split evenly or Split by item, or "Bring the bill to the table". | Dining, Bar | P2 |
| **Requests list for staff** | Handhelds and a bar screen show requests by table with how long they've waited: "Table 12 · More drinks · 3 min". Tap "On my way" so others know it's taken. | Dining, Bar | P2 |
| **Escalation** | Unanswered after a set time (for example 4 minutes) goes to the supervisor's handheld. | Dining | P2 |
| **Sections** | Requests go to the server whose section the table is in first. | Dining | P2 |
| **Abuse limits** | One request per table every 2 minutes; staff can switch a table's buttons off. | Dining | P2 |
| **Response report** | Average response time by area and shift. | Admin | P3 |

---

## 4. Waitlist texts

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Add a walk-in** | Name, mobile, party size, preferences (inside, outside, high chair, wheelchair access). | Dining, Bar | P3 |
| **Quoted wait time** | Worked out from tables in use and how long tables usually take at this time of day. | Dining | P3 |
| **Live position link** | Guest gets a text with a link showing their place in the queue, so they can go to the bar or walk the street. | Online | P3 |
| **"Your table is ready" text** | "Your table at the Bistro is ready. Please see the host within 10 minutes." Reply 1 to confirm or 2 to cancel. | Dining | P3 |
| **Seat from the waitlist** | Tapping Seat opens the table with the party's name and size. | Dining | P3 |
| **No-shows** | Not back within the time: marked as left; table goes to the next party. | Dining | P3 |
| **Branded sender name** | Texts come from the venue's name. Since 1 July 2026, branded sender names must be registered on the ACMA SMS Sender ID Register or they show as "Unverified", so the platform registers each venue's sender name through its SMS provider during setup. | Admin | P3 |
| **SMS costs** | A monthly text allowance per venue, then per-message pricing shown on the dashboard. | Admin | P3 |

---

## 5. Feedback after a visit

| Feature | Details | Area | Phase |
|---|---|---|---|
| **When it's sent** | After a paid bill with a known contact (email receipt, booking, online order, function). Default 2 hours later; never more than one survey per guest per fortnight. | Online | P3 |
| **Short survey** | Overall rating, then food, service and value, then a comment. Under a minute. | Online | P3 |
| **Low scores go to a manager** | Instant alert with the bill, table, time and server, so the manager can call the guest back. Linked to the log book. | Admin | P3 |
| **Google review link for everyone** | Every guest who finishes the survey is offered the Google review link, not only happy ones. Asking only satisfied customers for public reviews can mislead people, and ACCC guidance cautions businesses against it. | Online | P3 |
| **Trends** | Scores by week, area, day and shift; common words in comments ("slow", "cold", "friendly"). | Admin | P3 |
| **Staff shout-outs** | Positive comments that name a staff member can be shared with them in the staff app. | Staff app | P3 |

---

## 6. Consent and messaging rules

- **Spam Act:** marketing emails and texts need consent, must identify the venue, and must have an unsubscribe that works within 5 working days. Receipts, booking confirmations and "your table is ready" texts aren't marketing.
- **Consent recorded** with when and how it was given (ticked at checkout, signed up for loyalty).
- **One unsubscribe list per venue,** respected by every module.
- **Health details** (allergies) are kept only with consent and never used for marketing.

---

## 7. Screens needed

| Screen | Device |
|---|---|
| Gift voucher shop page and e-voucher email | Online |
| Voucher lookup, redeem and balance | POS, dashboard |
| Google profile: connection, hours, menu sync status, reviews | Dashboard |
| Guest's table page: Call staff, Ask for the bill, Pay | Online |
| Requests list | Handheld, bar screen |
| Waitlist list with Add, Text, Seat | Tablet at the host stand |
| Feedback survey and results | Online, dashboard |

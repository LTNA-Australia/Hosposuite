# Money Handling: Features

Cash, tips and the checks that stop money going missing. This is not accounting: the venue's books stay in Xero, MYOB or similar, and the totals from here are sent there (integrations.md).

_Last updated: 18 Dec 2026_

---

## Key

**Phases:** **P1** MVP · **P2** online and customers · **P3** staff and operations

**Areas:** mostly Admin, with Bar, Dining, Bottle shop, Functions and Front desk handling cash (see venue-areas.md)

---

## 1. Tip sharing

### Why it matters
Card tips get messy: they sit in the venue's bank account, someone works them out on a spreadsheet, and staff don't know if it was fair. The platform collects tips, splits them by rules everyone can see, and shows each person how their share was worked out.

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Tip prompt** | Optional tip screen before the card is tapped: 5%, 10%, 15%, custom, and a **No tip** button the same size as the others. Can be switched off per area. | Dining, Bar, Functions | P1 |
| **Tips on online orders and pay at table** | Same choices online. | Online | P2 |
| **Cash tips** | Added to the pool at cash-up from the tip jar, counted with a second person if the venue wants. | Admin | P3 |
| **Pool rules** | Venue picks one: by hours worked, by hours times role points (for example server 1.0, bartender 1.0, kitchen 0.8), by area (bar tips stay with bar staff), or to the person who served. Managers and owners in or out of the pool is a clear setting. | Admin | P3 |
| **Pool period** | Per shift, weekly or matched to the pay cycle. | Admin | P3 |
| **Hours come from timesheets** | Approved timesheets decide hours, so the split matches what people actually worked. | Admin | P3 |
| **Card fees on tips** | Venue's choice to cover the card fee (recommended) or take it from the pool. Whatever is chosen is shown on every statement. | Admin | P3 |
| **Staff statement** | In the staff app: "Your share this week: $84.20. You worked 21.5 of 312 pool hours. Pool total $1,222.10 after $19.60 card fees." | Staff app | P3 |
| **Paying tips** | Until payroll is decided: export each person's tip amount as a pay item to the venue's payroll software, or record a cash payout signed by the staff member. If the platform's payroll goes ahead, tips go on the payslip. | Admin | P3 |
| **Tips held** | A running total of tips collected but not paid out yet, so it never gets mixed up with takings. Sent to accounting as money owed to staff, not as sales. | Admin | P3 |
| **Tax note** | Tips paid through payroll are generally treated as wages for tax. Venues should check tax and super treatment with their accountant; the setup screen says so. | Admin | P3 |
| **History** | Every pool, rule used and payout kept; rule changes are logged with who changed them. | Admin | P3 |

---

## 2. Floats, cash-up, safe and banking

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Floats per drawer** | Each cash drawer has a float ($300 front bar, $200 bistro). Counted at open by denomination. | Bar, Dining, Bottle shop, Functions | P1 |
| **Cash drops** | Alert when a drawer holds more than a set amount ("Front bar drawer over $1,500. Do a cash drop."). Drops are counted, bagged and moved to the safe with two PINs. | Bar, Dining, Bottle shop | P2 |
| **Blind cash-up** | Staff count by denomination without seeing what's expected. The variance shows after submitting. | Bar, Dining, Bottle shop, Front desk | P1 |
| **Variance rules** | Over a set amount (for example $10) needs a manager to sign off with a reason. Repeated variances by the same person feed fraud alerts. | Admin | P1 |
| **Card totals matched** | The till's card total is matched against Square's records for the same period; any gap is shown with the transactions involved. | Admin | P1 |
| **Paid-outs from the till** | Cash paid from a drawer (bread delivery $45, window cleaner $60): reason, receipt photo, manager PIN. | Bar, Dining | P1 |
| **Safe register** | Safe counted at open and close by denomination, with an optional second person. Every movement in and out recorded: drops, floats issued, change orders, banking. | Admin | P2 |
| **Change orders** | Record coins and notes ordered from the bank and when they arrive. | Admin | P2 |
| **Banking** | Deposit bag number, amount, who took it, when, and a photo of the deposit slip. Sent to accounting so it matches the bank statement there. | Admin | P2 |
| **Petty cash** | Spend with receipt photo and category; top-ups recorded. Sent to accounting as spend. | Admin | P2 |
| **Cash report** | Daily: floats, takings, drops, paid-outs, tips, variance, banked, safe balance. | Admin | P2 |
| **Everything logged** | Times, people and edits kept; nothing can be deleted, only reversed with a reason. | Admin | P1 |

---

## 3. Fraud alerts

### Why it matters
Most till losses are small and repeated: a drink voided after it's been poured, a "no sale" drawer open, a discount for a mate. Single events are usually innocent; patterns are what matter. Alerts compare each person with the team, explain the pattern in plain words, and link to the actual transactions.

| Feature | Details | Area | Phase |
|---|---|---|---|
| **What's watched** | Voids after the docket printed or the item was sent; deleted items on open tabs; no-sale drawer opens; refunds, especially cash refunds and refunds with no original sale; discounts and comps above a limit or too often; price overrides; items moved between tabs repeatedly; tabs closed as staff meals or wastage; card refunds to a different card; gift vouchers issued without payment; repeated cash variances; sales by someone not clocked in; a manager PIN used when that manager isn't on shift; sales after closing. | Admin | P2 |
| **Compared with the team** | "Sam voided 14 items after they were sent to the kitchen this week. The team average is 3." Not raised for a single event unless it's large. | Admin | P2 |
| **Urgent alerts** | Optional instant alert for big single events (refund over $200, drawer opened 5 times in an hour with no sale). | Admin | P2 |
| **Daily digest** | Short list each morning for the owner or general manager only. | Admin | P2 |
| **Investigate screen** | The alert, the transactions behind it, a timeline of that shift, and camera times to check CCTV. | Admin | P2 |
| **Outcome** | Mark as Explained, Training needed or Looking into it, with a note. History stays. Alerts never accuse; the screen reminds managers to follow a fair process before taking any action. | Admin | P2 |
| **Prevention settings** | Require reasons for voids and discounts; manager PIN above set amounts; per-role limits per shift ("servers can comp up to $30 a shift"). | Admin | P1 |
| **Who can see** | Owner and general manager by default. Staff never see alerts about other staff. | Admin | P2 |

---

## 4. Screens needed

| Screen | Device |
|---|---|
| Tip prompt on the customer display | POS |
| Tip pool setup and pool results | Dashboard |
| Tip statement | Staff app |
| Blind cash-up by denomination | POS |
| Safe register and banking | Dashboard |
| Daily cash report | Dashboard |
| Fraud alerts list and investigate screen | Dashboard |

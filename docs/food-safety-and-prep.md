# Food Safety, Allergens and Prep: Features

Allergens, food safety records and prep lists in one module, because they share the same data. Recipes (from stocktake.md) say what's in each dish, so the platform knows its allergens. Prep lists say what the kitchen made, so it can print labels with use-by dates. Labels, fridge checks and cooling logs become the records a council officer asks for.

_Last updated: 18 Dec 2026_

---

## Key

**Phases:** **P1** MVP · **P2** online and customers · **P3** staff and operations · **P5** advanced

**Areas:** Admin, Kitchen, Bar, Dining, Bottle shop, Functions, Front desk, Online, Staff app (see venue-areas.md)

---

## 1. Allergen management

### Why it matters
A wrong answer about sesame or peanuts can put someone in hospital. Venues must be able to tell customers what's in unpackaged food when asked, and most allergy mistakes happen between the till and the kitchen: a note typed in a hurry, a docket that doesn't stand out, a swap nobody checked.

### Allergen list
The platform uses the Australian declarable allergens: **peanut, tree nuts** (almond, Brazil nut, cashew, hazelnut, macadamia, pecan, pine nut, pistachio, walnut), **egg, milk, gluten** (wheat, barley, oats, rye), **fish, crustacea, mollusc, soy, sesame, lupin** and **sulphites** (added at 10 mg/kg or more). Venues can add their own (celery, mustard, garlic, onion, chilli) for guests who ask. Dietary tags (vegetarian, vegan, halal, gluten free by recipe) are kept separate from allergens so they're never confused.

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Allergens on ingredients** | Each stock ingredient carries its allergens, "may contain" warnings and the supplier's spec sheet (PDF). Buying a different brand of bread asks "Do the allergens change?" | Admin | P1 |
| **Allergens worked out for each menu item** | Rolled up from the recipe, including sauces and sub-recipes. A manager confirms the result once; anything entered by hand is marked "Entered by hand" so it gets checked. | Admin, Kitchen | P1 |
| **Modifier effects** | Modifiers can add or remove allergens. "No aioli" removes egg; "add satay" adds peanut. Only swaps the recipe allows are offered. | Admin, Dining, Bar | P1 |
| **Allergy on the order** | One button on the till: pick the guest's allergies (Table 6, seat 2: sesame). Items containing them show a warning before they're added, with safe swaps suggested. | Dining, Bar, Functions, Front desk | P1 |
| **Override needs a reason** | Adding an item that contains the allergy anyway needs a reason ("Guest confirmed trace is fine") and is logged. | Dining, Bar | P1 |
| **Allergy dockets that can't be missed** | Printed dockets start with a large inverted "ALLERGY: SESAME" block and the seat number. | Kitchen, Bar | P1 |
| **Kitchen screen acknowledge** | Allergy tickets show the allergy at the top and can't be bumped until a chef taps "Allergy seen". Who tapped it and when is logged. | Kitchen | P1 |
| **Allergy orders to the head chef** | Optional: allergy tickets also show on the pass screen, so the head chef checks the plate before it goes. | Kitchen | P2 |
| **Online allergen menu** | Each item lists allergens; guests filter ("hide items with milk"). A short cross-contact note sits on the menu ("We use nuts in our kitchen"). | Online | P2 |
| **QR and kiosk orders** | Guests pick allergies before ordering; the order arrives flagged like a till order. | Online | P2 |
| **Allergy on customer profiles** | Saved only with the guest's consent (it's health information under the Privacy Act). Shows on bookings and when the guest is added to an order. | Dining, Front desk | P3 |
| **Bookings and functions** | Booking forms ask about allergies; function dietary lists bring every guest's allergies to the kitchen (functions-events.md). | Dining, Functions, Kitchen | P3 |
| **Allergen matrix for staff** | Printable and on-screen table of every item against every allergen, updated when the menu changes. Kept in the staff app and document library. | Admin, Staff app | P1 |
| **Change alerts** | Changing a recipe or supplier product lists the menu items affected: "3 items now contain sesame. Check the menu and tell front of house." | Admin | P2 |
| **Allergy incident record** | If something goes wrong: what was ordered, what was served, who made it, the docket and screen log, what was done. Links to the manager's log book. | Admin | P3 |

---

## 2. Food safety records

### What the law asks for
Since 8 December 2023, **Standard 3.2.2A** (Food Safety Management Tools) sets three tools: food handler training, a food safety supervisor, and records that show critical food safety steps were done. In Victoria, councils class premises 1 to 4. **Class 1, 2 and 3A premises must appoint a food safety supervisor and train food handlers.** Class 1 and class 2 venues with a food safety program are exempt from the record tool because their program already covers it; class 2 venues without a program must be able to show their controls to council; class 3A is exempt from the record tool. Most restaurants, pubs and cafés are class 2.

The platform turns the paper folder into quick taps on a kitchen tablet, and it maps checks to the venue's own food safety program.

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Venue food safety profile** | Council class, council name, registration number and renewal date, food safety program (uploaded PDF), food safety supervisor(s). | Admin | P3 |
| **Food safety supervisor** | Who it is, certificate date, reminder before renewal (certification is renewed at least every 5 years). Warns if no supervisor is rostered on a trading day (optional). | Admin, Staff app | P3 |
| **Food handler training** | Each kitchen and floor staff member's training record (course, date, certificate). New staff are assigned it in onboarding. | Admin, Staff app | P3 |
| **Fridge and freezer checks** | Each fridge and freezer is listed with its target (fridges 5°C or below, freezers frozen hard). Staff log temps at set times (for example 10am and 4pm). Missed checks show on Home. | Kitchen, Bar | P3 |
| **Receiving checks** | Part of receiving a delivery (stocktake.md): chilled at 5°C or below, frozen still hard, packaging intact, use-by dates OK. Rejected items are recorded with a photo. | Kitchen, Bar | P3 |
| **Cooking and reheating checks** | Probe temps for high-risk items (chicken, mince, rolled roasts). The venue sets its own targets from its program. | Kitchen | P3 |
| **Hot holding** | Bain-marie and pie warmer checks at 60°C or above. | Kitchen | P3 |
| **Cooling log** | Start a cooling timer on cooked bulk food: it must drop from 60°C to 21°C within 2 hours, then to 5°C within another 4 hours. The tablet reminds the chef at each check. | Kitchen | P3 |
| **Out-of-fridge timer (2 hour / 4 hour rule)** | For buffet and function trays: under 2 hours out, use or refrigerate; 2 to 4 hours, use it; over 4 hours, throw it out. The timer runs on the kitchen screen. | Kitchen, Functions | P3 |
| **Corrective actions** | Any reading out of range asks what was done (adjusted thermostat, moved stock, threw food out) and logs waste to stock automatically. A faulty fridge also raises a maintenance request (operations.md). | Kitchen | P3 |
| **Cleaning and sanitising schedules** | Tasks by area and frequency (daily, weekly, monthly): benches, slicer, fryer oil change, cool room floor, ice machine. Ticked with name and time. Sanitiser strength checks if the program needs them. | Kitchen, Bar | P3 |
| **Pest control** | Visit dates, contractor reports (PDF), sightings logged by staff with a photo. | Admin | P3 |
| **Council inspection pack** | One button: all records for a date range, the food safety program, supervisor and training certificates, as a PDF. Records are kept for at least the time the law and the venue's program require (default 2 years). | Admin | P3 |
| **Missed and late records** | Shown as text with an icon on Home ("2 fridge checks missed today"), never hidden. Late entries are marked late, not backdated. | Admin | P3 |
| **Wireless temperature sensors** | Optional fridge and freezer sensors that log by themselves and alert a manager's phone if a cool room warms overnight. | Kitchen, Bar | P5 |

---

## 3. Prep lists and labels

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Prep items** | Sub-recipes the kitchen makes ahead: sauces, dressings, cut veg, portioned proteins, desserts. Each has a yield, shelf life, storage, allergens, station and method with photos. | Admin, Kitchen | P3 |
| **Par levels by day** | Different pars for a quiet Tuesday and a busy Saturday (40 portions of chips Tuesday, 120 Saturday). | Admin | P3 |
| **Automatic prep list** | Par minus what's left, adjusted for bookings, functions and the sales forecast (insights.md). "Saturday: 96 covers booked, wedding of 80. Make 140 arancini." | Kitchen | P3 |
| **By station and by time** | Grouped by station (grill, larder, pastry) with "ready by" times and estimated minutes, so the morning chef can plan. | Kitchen | P3 |
| **Assign and tick off** | Chefs claim tasks, enter how much they made, and tick them off on the kitchen tablet. Progress shows on the head chef's screen. | Kitchen | P3 |
| **Labels on completion** | Ticking a task prints a label: item, made date and time, use-by, allergens, who made it. Works with small label printers. | Kitchen, Bar | P3 |
| **Bar prep** | Cut garnishes, sugar syrup, batched cocktails, with their own pars and labels. | Bar | P3 |
| **Made batches go into stock** | Making 5 litres of gravy uses up its ingredients and adds 5 litres of gravy to stock, so stocktake numbers stay right. | Kitchen | P3 |
| **End of night count** | Quick count of prep items left, so tomorrow's list is right. Expired prep is logged as waste. | Kitchen | P3 |
| **Function prep** | Each confirmed function adds its prep to the right day's list. | Kitchen, Functions | P3 |

---

## 4. Screens needed

| Screen | Device |
|---|---|
| Allergen setup for an item (rolled-up allergens, confirm, modifiers) | Dashboard |
| Allergy picker on the till and the item warning | POS |
| Allergy ticket on the kitchen screen with "Allergy seen" | Kitchen screen |
| Allergen menu with filters | Online |
| Food safety today: checks due, done, missed | Kitchen tablet |
| Temperature entry (big number pad, fridge name, target) | Kitchen tablet |
| Cooling timer list | Kitchen tablet |
| Cleaning checklist by area | Kitchen tablet, staff app |
| Prep list by station with tick off and label print | Kitchen tablet |
| Inspection pack builder | Dashboard |

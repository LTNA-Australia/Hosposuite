# Staff Management: Features

Rostering, clocking in, timesheets, the staff app and HR for hospitality venues. Built to work with the platform's POS. Payroll is on hold, so approved timesheets and tips export to the venue's own payroll software for now (integrations.md).

_Last updated: 18 Dec 2026_

---

## Key

**Phases:** **P1** MVP · **P3** staff release · **P4** payroll release (on hold) · **P5** advanced

**Areas:** staff are rostered to the venue's areas (Bar, Bistro, Kitchen and so on), and each area can require training such as an RSA. See venue-areas.md.

**Seen in**

| Code | Product |
|---|---|
| **WL** | Wageloch (manager system, Time Kiosk and Wageloch Mobile) |
| **HL** | H&L POS |
| **SI** | Shiji Infrasys |
| **STD** | Industry standard or Australian requirement |
| **OWN** | The platform's own addition |
| **VENUE** | Gap seen from an employee's view of a working venue's setup |

---

## 1. Rostering (manager)

| Feature | Seen in | Phase |
|---|---|---|
| Week view: staff down the side, days across, drag and drop shifts | WL | P3 |
| Roster by area (the venue's own areas: bar, bistro, kitchen, functions) and across venues | WL | P3 |
| Area training checks: warns when someone without a current RSA is rostered to the bar, bottle shop or a function bar, or without food handler training to the kitchen (operations.md) | OWN | P3 |
| Functions shown on the roster with suggested staff numbers (functions-events.md) | OWN | P3 |
| Split shifts on the same day, with the break shown | WL | P3 |
| Shifts linked to the award, pay level and skills | WL | P3 |
| Warnings while rostering: overtime, short breaks between shifts, unavailability clashes, missing certificates | WL, OWN | P3 |
| Live labour cost and wage-to-sales % while building the roster | WL, OWN | P3 |
| Forecast row on the roster: expected sales and covers per area, with staffing suggestions (insights.md) | OWN | P3 |
| Copy last week and roster templates | STD | P3 |
| Open shifts staff can pick up | OWN | P3 |
| Publish by push, email or text | WL | P3 |
| Shift notes ("Function in room 2", "Opening duties") | WL | P3 |

---

## 2. Clocking in

| Feature | Seen in | Phase |
|---|---|---|
| Clock-in kiosk on a back-office PC or tablet, separate from the till | WL | P1 |
| PIN as the standard on every device | STD | P1 |
| Clock in on the POS too | STD | P1 |
| Kiosk shows who's on and off without showing everyone's full name and clock-on time to passers-by (the current kiosk lists every staff member by full name) | VENUE, OWN | P1 |
| Shows your rostered shift when you clock on ("You're on 6:30am to 10:00am") | OWN | P1 |
| Early or late clock-ons flagged for manager approval | OWN | P3 |
| Breaks: start and end on the kiosk or app | STD | P3 |
| Optional fingerprint scanner (USB). Opt-in with written consent, PIN always available, template stored (never an image), privacy notice at registration, template deleted when staff leave | WL, OWN | P3 |
| Clock in on the staff app with GPS, limited to the venue (geofence) | WL, OWN | P3 |
| Manual clock-in when GPS isn't available, flagged for approval | WL | P3 |
| Photo on clock-in to stop buddy-punching | STD | P3 |
| Late and no-show alerts to the manager | OWN | P3 |
| Device management for kiosks and scanners | WL | P3 |

> Fingerprints are sensitive information under the Privacy Act. In Lee v Superior Wood (2019) the Fair Work Commission found a worker's dismissal unfair after he refused to register his fingerprint, partly because the employer had no privacy policy or proper consent. Fingerprint use must stay optional.

---

## 3. Timesheets and approvals (manager)

| Feature | Seen in | Phase |
|---|---|---|
| Timesheets built from clock data | WL | P3 |
| Rostered vs actual for every shift | WL | P3 |
| Flags: late, early, long break, no clock-out, over rostered hours | OWN | P3 |
| Approve one or approve all | WL | P3 |
| Edits need a reason and are logged | OWN | P3 |
| Approved timesheets feed the platform's payroll, if it goes ahead | OWN | P4 |
| Export to the venue's payroll software (Xero Payroll, MYOB, Employment Hero or CSV) with hours split by pay category (integrations.md) | STD | P3 |

---

## 4. Requests (manager)

| Feature | Seen in | Phase |
|---|---|---|
| Leave requests with type, dates, part day and comments | WL | P3 |
| Unavailability requests (one-off and repeating) | WL | P3 |
| Shift swaps and replacements | WL | P3 |
| Approve or decline in one list, with roster impact shown | OWN | P3 |
| Choose which request types staff can submit | WL | P3 |

---

## 5. Staff app (employee)

From the employee's side of the current app, plus what's missing.

| Feature | Seen in | Phase |
|---|---|---|
| Home: next shift, quick actions, this week's shifts and total hours | WL | P3 |
| My roster: week list with split shifts and breaks | WL | P3 |
| Add shifts to your phone calendar | STD | P3 |
| Leave requests and scheduled leave | WL | P3 |
| Unavailability: current and create | WL | P3 |
| Your own clock times | WL | P3 |
| Tasks: to do and completed | WL | P3 |
| Profile: personal, contact, bank, emergency contact, TFN and super details | WL | P3 |
| **Shift swaps** and an open-shift board | OWN | P3 |
| **Who you're working with** on each shift | VENUE, OWN | P3 |
| **Shift notes** from the manager | OWN | P3 |
| **Leave balance** shown while requesting leave | VENUE, OWN | P4 |
| **Expected pay** per shift and per week | OWN | P4 |
| **Payslips** | OWN | P4 |
| **Team messages** and announcements | OWN | P3 |
| **Certificates** (RSA, food safety) with expiry reminders | OWN | P3 |
| Clock in from the app (where the venue allows it) | WL | P3 |
| Push notifications: roster published, request approved, shift offered | WL | P3 |
| Browser staff portal with the same features | WL | P3 |
| One consistent design throughout (the current app mixes fonts and header styles) | VENUE | P3 |
| One login shared with the POS PIN | OWN | P3 |
| **Tip statement:** your share and how it was worked out (money-handling.md) | OWN | P3 |
| **Training:** courses due, menu knowledge cards, quizzes (section 9) | OWN | P3 |
| **Documents:** policies and emergency procedures, read and acknowledge (section 10) | OWN | P3 |
| **Checklists:** opening, closing and cleaning tasks for the area you're working (operations.md) | OWN | P3 |
| **Report a problem** with a photo (operations.md) | OWN | P3 |

---

## 6. Manager mode in the app

| Feature | Seen in | Phase |
|---|---|---|
| Who's on now, late or not clocked in | OWN | P3 |
| Live sales vs wage % | OWN | P3 |
| Approve timesheets, leave and swaps from the phone | OWN | P3 |
| Send a message to all staff or a group | OWN | P3 |

---

## 7. HR and onboarding

| Feature | Seen in | Phase |
|---|---|---|
| Invite staff by text or email | WL | P3 |
| Digital onboarding: TFN declaration, super choice or stapled fund, bank and contact details | WL, STD | P3 |
| Fair Work Information Statement and casual employment statement issued | STD (required) | P3 |
| Contracts with e-signing | STD | P3 |
| Checks that onboarding is filled in properly | OWN | P3 |
| Staff records: role, pay level, award, documents | WL, HL, SI | P3 |
| Certificates, visas and police checks with expiry alerts | WL, OWN | P3 |
| Staff notes (performance, incidents), visible to managers | WL | P3 |
| Task lists and checklists (opening, closing, cleaning); full detail in operations.md and food-safety-and-prep.md | WL, SI | P3 |
| Offboarding: final pay handover, access removed, biometric template deleted | OWN | P3 |
| Import staff from Deputy, Tanda, Wageloch or a CSV | OWN | P3 |

---

## 8. Award and pay rules (with payroll, on hold)

| Feature | Seen in | Phase |
|---|---|---|
| Hospitality Industry (General) Award built in: penalty rates, overtime, casual loading, junior rates, split shift allowance | WL | P4 |
| Enterprise agreement support | WL | P5 |
| Plain-language rule setup (overtime, time in lieu) | OWN | P4 |
| Leave accruals and balances | WL, STD | P4 |
| Public holidays by state | STD | P4 |

> Payroll is on hold. If it goes ahead, pay runs, super, STP lodging and paying staff are in features.md Part B. Until then, award rules are still useful: they split exported hours into the right pay categories for the venue's payroll software.

---

## 9. Training

| Feature | Seen in | Phase |
|---|---|---|
| Courses made of short lessons: text, photos, short videos and PDFs | OWN | P3 |
| Quizzes with a pass mark; staff can retry until they pass | OWN | P3 |
| Assigned by role and area with due dates (a new bartender gets "Bar basics", "Our beer and wine list", "Cocktail specs" and "Closing the bar") | OWN | P3 |
| Required before a first shift in an area (for example allergen training before working the floor) | OWN | P3 |
| Practical sign-off by a trainer for hands-on skills ("Can change a keg", "Can do a blind cash-up") | OWN | P3 |
| **Menu knowledge cards** built automatically from the menu: photo, description, allergens, upsell notes. A short "What's new on the menu" lesson is created when items change | OWN | P3 |
| Allergen quiz built from the venue's own allergen matrix (food-safety-and-prep.md) | OWN | P3 |
| Certificates with expiry: RSA, food handler, food safety supervisor, first aid, Working with Children where needed | WL, STD | P3 |
| Progress for managers: who's done what and who's overdue | OWN | P3 |
| Training time logged as paid time and sent to timesheets (required training is generally work time) | STD | P3 |
| Starter course library venues can copy and edit | OWN | P5 |

---

## 10. Document library

| Feature | Seen in | Phase |
|---|---|---|
| Venue documents in folders by area: policies, menus, drink specs, procedures, licence documents | OWN | P3 |
| Policies: code of conduct, bullying and harassment, uniform, social media, drug and alcohol, privacy | STD | P3 |
| Emergency procedures: evacuation plan, fire, first aid kit and defibrillator locations, emergency contacts. Saved on staff phones so they open without signal | OWN | P3 |
| Safety data sheets for cleaning chemicals, where every staff member can reach them | STD | P3 |
| Versions: a new upload keeps the old one and asks who needs to read it again | OWN | P3 |
| Read and acknowledge: staff tap "I've read this"; managers see who hasn't | OWN | P3 |
| Review dates with reminders when a policy is due for review | OWN | P3 |
| Permissions by role (a managers-only folder for cash procedures and incident forms) | STD | P3 |
| Search across every document | STD | P3 |

---

## 11. Still to learn from the management side

Seen so far: the employee app and the Time Kiosk. Still to see:
- Building and publishing a roster
- Approving timesheets and what flags managers get
- Handling leave and unavailability requests
- What reports managers use (labour cost, hours)
- How pay rules and award levels are set up

Ways to see it: a quick walkthrough from a manager, a Deputy or Tanda free trial, or Wageloch's public user guides.

# The Company Side: Features

Everything the business behind the platform needs to sell it, run it and support it. The platform will be its own company, separate from LTNA. None of this is seen by venues except billing, help and the status page.

_Last updated: 18 Dec 2026_

---

## Key

**Phases:** **P1** needed before the first paying venue · **P2** needed before 20 venues · **P3** and later

---

## 1. Admin console (internal)

| Feature | Details | Phase |
|---|---|---|
| **Venues list** | Every venue with plan, modules switched on, number of devices, last sync, app versions, status (Trial, Live, Overdue, Cancelled). | P1 |
| **Venue setup** | Create a venue, choose its template and areas, run imports for it, build the menu for it (done-for-you setup). | P1 |
| **Device health** | Which tills, printers and kitchen screens are online, their battery and version, last error. | P1 |
| **View as venue** | Support can see a venue's dashboard only with the venue's permission, for a set time, with every action logged and shown to the venue. | P1 |
| **Feature switches** | Turn features on for one venue first (early testers) before everyone. | P1 |
| **Notes and history** | Calls, tickets, changes and who made them, per venue. | P1 |
| **Internal roles** | Support, onboarding, engineering, finance, owner. Two-factor sign-in required for everyone. | P1 |
| **Alerts** | Venues with sync errors, failed Square connections, printers offline during trade, or payment problems. | P2 |

---

## 2. Billing and subscriptions

| Feature | Details | Phase |
|---|---|---|
| **Plans** | Handheld only; Full POS (planned $120/month per venue, 0% commission); add-on modules (Staff, Stock, Functions, Operations) with prices to be set. Extra devices and extra venues priced clearly. | P1 |
| **Trial** | Free trial period, with a reminder before it ends. | P1 |
| **Paying** | Card or direct debit through a billing provider (to choose). Tax invoices with the company's ABN emailed each month. | P1 |
| **GST** | The company will likely pass the $75,000 GST registration threshold early, so prices should be set GST-inclusive from the start. | P1 |
| **Failed payments** | Retries and emails, then a 14-day grace period. After that the dashboard goes read-only, but **the tills never stop taking orders or payments mid-service.** | P1 |
| **Changes** | Upgrade, downgrade, add a venue, add modules; charges adjusted from the change date. | P2 |
| **Leaving** | Cancel any time; full data export offered; data deleted after a set period unless the venue asks sooner. | P1 |
| **Hardware on the bill** | Hardware bought or rented from the company shown as separate lines. | P2 |
| **Revenue reports** | Monthly recurring revenue, new venues, cancellations, reasons for leaving. | P2 |

---

## 3. Support desk

Hospitality trades at night and on weekends, so support has to be there when venues are busy.

| Feature | Details | Phase |
|---|---|---|
| **Help centre** | Short articles with screenshots for every screen; searchable; linked from a Help button inside the apps. | P1 |
| **Contact options** | Chat in the dashboard, email, and a phone line for urgent problems during trading hours. | P1 |
| **Priorities** | **Urgent:** can't take orders or payments. **High:** a feature is broken. **Normal:** a question or request. Response targets for each, with urgent covered through evenings and weekends. | P1 |
| **Tickets** | Every contact becomes a ticket linked to the venue, with status and history. | P1 |
| **Device logs** | A till can send its logs to support with one tap. | P1 |
| **What's new** | Release notes and short videos for new features, shown in the dashboard. | P2 |
| **Feedback board** | Venues suggest and vote on features. | P3 |

---

## 4. Hardware kits

Tested, set up before shipping, and swapped quickly when something breaks.

| Kit | What's in it |
|---|---|
| **Handheld** | Android phone or small tablet with case, Square Reader, charging dock |
| **Counter** | Tablet with stand, Square Reader, receipt printer (models such as the Epson TM-m30III or Star mC-Print3), cash drawer |
| **Kitchen** | Wall-mounted touch screen or tablet per station, kitchen printer for backup dockets (impact printers cope with heat), optional bump bar |
| **Bar extras** | Second printer for drinks dockets, customer display for tips |
| **Labels** | Small label printer for prep labels |
| **Network** | Business router and Wi-Fi access points, small UPS so tills and printers ride out a power blip |

| Feature | Details | Phase |
|---|---|---|
| **Pre-set** | Devices arrive signed in to the venue, assigned to areas, printers paired. | P2 |
| **Supported list** | Published list of tested devices and printers; venues can use their own if it's on the list. | P1 |
| **Spares and swaps** | Next business day replacement for kit bought from the company. | P2 |
| **Rent or buy** | Monthly rental option to keep upfront costs low. | P3 |
| **Install partners** | Local technicians who can install and set up on site, in regions the company doesn't cover itself. | P3 |

---

## 5. Status page and alerts

| Feature | Details | Phase |
|---|---|---|
| **Public status page** | Each part shown separately: POS sync, dashboard, online ordering, bookings, texts, Square, delivery apps. | P1 |
| **Incident updates** | What's affected, what venues should do, updates every 30 minutes until fixed, a short report after. | P1 |
| **Subscribe** | Venues get incident updates by email or text. | P1 |
| **In-app banner** | Shown on tills and the dashboard during an incident, in plain words ("Online orders are delayed. Your tills are fine and working offline.") | P1 |
| **Monitoring** | Automatic checks every minute, with an on-call person for evenings and weekends. | P1 |
| **Offline first** | Tills keep trading during an outage and sync afterwards, so most incidents don't stop service. | P1 |

---

## 6. Legal and security

| Area | What's needed | Phase |
|---|---|---|
| **Company setup** | The new company registered as a Pty Ltd, with the platform's code, designs and brand owned by it (assigned from whoever built them). Trade mark the name once chosen. | P1 |
| **Venue agreement and terms** | Service terms, acceptable use, uptime commitment, data ownership (the venue owns its data), what happens on cancellation. | P1 |
| **Privacy policy** | Written to the Australian Privacy Principles from day one, covering venues' staff and guests. Venues get a template privacy notice for their own guests. | P1 |
| **Data breaches** | A plan for the Notifiable Data Breaches scheme: who decides, how venues and people are told, and the OAIC notice. | P1 |
| **Tax file numbers** | Anyone holding TFNs must follow the Privacy (Tax File Number) Rule whatever their size, so TFNs collected in onboarding are encrypted, limited to payroll roles and logged. | P3 |
| **Record keeping** | Employee records kept for 7 years (Fair Work); food safety and liquor records kept as long as the law and the venue's program require. Retention set per record type. | P3 |
| **Card data** | Card details never touch the platform; Square handles them. This keeps the platform's card security burden small. | P1 |
| **Data in Australia** | Venue data hosted in Australian data centres. | P1 |
| **Backups** | Automatic backups with point-in-time restore, kept for at least 35 days, with a test restore every quarter. | P1 |
| **Access and sign-in** | Two-factor sign-in for dashboard owners and managers; roles and permissions; full audit logs. | P1 |
| **Security baseline** | ASD Essential Eight for the company's own systems; encryption in transit and at rest; yearly penetration test; a vulnerability disclosure page. | P2 |
| **Certification later** | ISO 27001 or SOC 2 when larger groups ask for it. | P3 |
| **If payroll goes ahead** | ATO digital service provider registration and its Operational Security Framework (features.md, Part B). | P4 |
| **Accessibility** | Dashboard and online pages built to WCAG 2.2 AA. | P1 |
| **Insurance** | Professional indemnity and cyber insurance before the first paying venue. | P1 |

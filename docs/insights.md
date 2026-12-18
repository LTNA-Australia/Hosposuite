# Insights: Features

Reports tell a manager what happened. Insights tell them what it means and what to do next. Standard POS reports stay in pos-system.md (section 13); this file covers forecasting, menu performance and plain-language insights.

_Last updated: 18 Dec 2026_

---

## Key

**Phases:** **P3** staff and operations · **P5** advanced

**Areas:** set up and read in Admin; results feed the Kitchen, Bar and Dining (see venue-areas.md)

**Rules for every insight:**
- Built only from the venue's own data and named outside sources (weather, holidays). Nothing made up.
- Every number links to the report behind it.
- Says how sure it is, in plain words.
- Small changes aren't raised; only changes big enough to act on.

---

## 1. Sales forecasts

| Feature | Details | Area | Phase |
|---|---|---|---|
| **What's forecast** | Sales, covers and top items for each area by hour, for the next 14 days. | Admin | P3 |
| **What it uses** | The venue's sales history (same weekday over recent weeks and the same week last year), bookings and functions already on the books, public holidays by state and school holidays. | Admin | P3 |
| **Weather** | Bureau of Meteorology forecast added in. Beer gardens and cafés move with the weather; the forecast learns how much for each venue. | Admin | P5 |
| **Local events** | Managers add events the data can't know: a footy final, a festival in town, a road closure. After the day, the platform learns how much the event changed sales. | Admin | P5 |
| **Roster suggestion** | "Saturday dinner forecast is 20% above usual. Suggest one more on the bar from 6pm." Shown while building the roster, with labour cost against the area's wage % target. | Admin | P3 |
| **Prep and ordering** | Forecast covers adjust prep lists (food-safety-and-prep.md) and stock order suggestions (stocktake.md). | Kitchen, Bar | P3 |
| **Cash and float hints** | Larger float suggested for big cash days (markets, events). | Admin | P5 |
| **How accurate it was** | "Last week's forecasts were within 8% of actual sales." Shown so managers know how much to trust it. | Admin | P3 |
| **Start simple** | First version: weighted averages with bookings and holidays. Smarter models only once venues have a year of data. | Admin | P3 |

---

## 2. Menu performance

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Per item** | Number sold, sales, cost from the recipe, food or drink cost %, profit per item and total profit, by area and period. | Admin | P3 |
| **Four plain groups** | Items sorted by how popular and how profitable they are: **Keep and feature** (popular and profitable), **Fix the cost or price** (popular, low profit), **Promote more** (profitable but not selling), **Think about removing** (neither). | Admin | P3 |
| **Price change check** | "If the parmi goes from $28 to $30 and sells the same, profit rises about $340 a week." Shows the assumption clearly. | Admin | P3 |
| **Cost changes** | Supplier price rises flagged against items: "Beef price up 12% this month. Steak sandwich cost % now 38%." | Admin | P3 |
| **Kitchen effort** | Average cook time from the kitchen screen, so a slow, low-profit dish stands out on busy nights. | Kitchen | P3 |
| **Modifiers and add-ons** | Which add-ons sell and what they add to profit ("Add bacon: 210 sold, $630 profit"). | Admin | P3 |
| **Waste per item** | Waste logged against items (stocktake.md) shown next to their sales. | Admin | P3 |
| **Drinks too** | Beer, wine and cocktails get the same view, using pour costs and line wastage. | Bar | P3 |
| **Menu change history** | When items were added, removed or repriced, so before and after can be compared. | Admin | P3 |

---

## 3. Plain-language insights

| Feature | Details | Area | Phase |
|---|---|---|---|
| **Insight feed on Home** | A few short lines, newest first: "Tuesday lunches are down 15% this month compared with the last 3 months." | Admin | P3 |
| **Weekly digest** | Monday 7am email or app summary: last week's sales and wage % by area, best and worst sellers, biggest changes, anything that needs attention. | Admin | P3 |
| **What to do** | Each insight can suggest an action: "Roster one less on Tuesday lunch", "Check the steak cost", "3 fridge checks were missed this week". | Admin | P3 |
| **Kinds of insight** | Sales trends, wage % against target, food and drink cost %, voids and discounts (from money-handling.md), stock variance, waste, guest feedback scores, missed food safety checks, slow kitchen times. | Admin | P3 |
| **Useful or not** | Managers can mark an insight "Not useful"; that kind is shown less. | Admin | P3 |
| **Staff-friendly versions** | Optional team messages for the staff app ("Great Saturday: busiest dinner since Easter"). No individual performance shown to other staff. | Staff app | P3 |
| **Ask a question** | Type "How did the bistro go last weekend compared with the one before?" and get an answer with the numbers and a link to the report. | Admin | P5 |

---

## 4. Screens needed

| Screen | Device |
|---|---|
| Forecast by area and day with actual vs forecast | Dashboard |
| Roster screen with forecast row | Dashboard |
| Menu performance table and the four groups | Dashboard |
| Item detail: sales, cost, profit, history | Dashboard |
| Insight feed on Home | Dashboard, manager app |
| Weekly digest email | Email |

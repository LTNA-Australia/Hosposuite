# Stocktake and Inventory: Features

Stock levels, stocktakes, ordering, receiving and food and drink cost control for hospitality venues. Linked to the POS (sales use up stock), food safety and prep (receiving checks, made batches) and the venue's accounting software (supplier bills, integrations.md).

_Last updated: 18 Dec 2026_

---

## Key

**Phases:** **P2** stock basics · **P3** full stocktake and ordering · **P5** advanced

**Areas:** each venue area uses stock from its own location, so a pint sold in the front bar comes out of the bar cool room and a parmi comes out of the kitchen stores. See venue-areas.md.

**Seen in**

| Code | Product |
|---|---|
| **HL** | H&L POS |
| **HP** | HiPPOS |
| **SI** | Shiji Infrasys |
| **NO** | Next Order |
| **STD** | Industry standard |
| **OWN** | The platform's own addition |

---

## 1. Why it matters

For most venues, food and drink are the biggest cost after wages. A stocktake shows what should be on the shelf (from sales and deliveries) against what's actually there. The gap is waste, over-pouring, theft or mistakes. Cutting that gap by a few percent is often worth more than the software costs.

---

## 2. Stock items

| Feature | Seen in | Phase |
|---|---|---|
| Stock items separate from menu items (one bottle of gin makes many drinks) | STD | P2 |
| Units and conversions: buy by the case, store by the bottle, count in tenths or millilitres, sell by the nip | STD | P2 |
| Categories: spirits, wine, beer, soft drinks, food by type, packaging, cleaning | STD | P2 |
| Storage locations: bar, cellar, coolroom, freezer, dry store, each linked to a venue area | STD | P2 |
| Par level (how much you want on hand) and reorder point per item | STD | P2 |
| Cost price, updated from the latest invoice | STD | P2 |
| Suppliers per item, with their codes and pack sizes | STD | P3 |
| Barcodes for counting and receiving | HL, SI | P3 |
| Standard pre-filled items to set up faster | SI | P3 |
| Import from a CSV or the old system | OWN | P2 |

---

## 3. Recipes and how sales use stock

| Feature | Seen in | Phase |
|---|---|---|
| Recipes for menu items: ingredients and quantities (30 ml gin + 150 ml tonic) | SI, STD | P3 |
| Each sale on the POS takes the recipe's stock off the shelf automatically | HL, SI | P3 |
| Modifiers use stock too (oat milk, extra shot, upsize) | STD | P3 |
| Prep items and sub-recipes (sauces, batch cocktails, stocks) | STD | P3 |
| Yield percentages (a whole fish gives 55% usable fillet) | STD | P3 |
| Food cost and gross profit % per menu item | STD | P3 |
| Price change alerts when an ingredient's cost goes up | OWN | P3 |

---

## 4. Doing a stocktake

| Feature | Seen in | Phase |
|---|---|---|
| Count on a phone or tablet, walking area by area in shelf order | STD | P3 |
| Scan a barcode to find the item | HL, SI | P3 |
| Partial bottles in tenths or by weight (Bluetooth scale) | STD | P5 |
| Several people counting different areas at once | STD | P3 |
| Count sheets printable for venues that prefer paper | STD | P3 |
| Stock levels frozen at the start time, so sales during the count don't throw it off | STD | P3 |
| Blind counts (staff don't see the expected number) | STD | P3 |
| Recount prompts for big differences | OWN | P3 |
| Manager review and sign-off; locked once approved | STD | P3 |
| Schedules: weekly bar count, monthly full count, spot checks on high-value items | STD | P3 |
| Works offline in a coolroom or cellar with no signal, syncs after | OWN | P3 |

---

## 5. Stocktake results

| Feature | Seen in | Phase |
|---|---|---|
| Variance report: expected vs counted, by item and in dollars | STD | P3 |
| Biggest losses first | OWN | P3 |
| Cost of goods sold for the period | STD | P3 |
| Stock on hand value | STD | P3 |
| Food cost % and drink cost % against targets | STD | P3 |
| Trends across stocktakes (the same items keep going missing) | OWN | P5 |
| Shown on the dashboard Home ("Bar variance $312 this week") | OWN | P3 |

---

## 6. Waste and other stock movements

| Feature | Seen in | Phase |
|---|---|---|
| Log wastage with a reason: spoiled, dropped, spilt, returned, out of date | STD | P3 |
| Staff meals and staff drinks | STD | P3 |
| Comps and promotions (welcome drinks, manager comps) take stock off too | STD | P3 |
| Keg and tap line waste (line cleaning, first pours) | STD | P5 |
| Transfers between areas and venues | SI | P3 |
| Quick logging from the POS or kitchen screen | OWN | P3 |

---

## 7. Ordering and receiving

| Feature | Seen in | Phase |
|---|---|---|
| Low-stock alerts | HP, SI | P2 |
| Suggested orders to bring items back to par | HP, SI | P3 |
| Purchase orders sent to suppliers by email | HP, SI | P3 |
| Receive deliveries against the order: short, damaged or substituted items flagged | STD | P3 |
| Invoice prices checked against the agreed price | OWN | P3 |
| Received invoices sent as draft bills (with the invoice photo) to the venue's Xero, MYOB or QuickBooks (integrations.md) | OWN | P2 |
| Supplier price lists and price history | STD | P5 |

---

## 8. Food safety

Moved to **food-safety-and-prep.md**: receiving checks (temperatures, packaging, use-by dates), fridge and freezer records, cleaning schedules, prep batches and use-by labels. Allergens on ingredients also live there and roll up through the recipes in section 3.

---

## 9. Screens needed

- **Dashboard, Stock app:** inventory list, item detail, recipes, suppliers and orders, stocktakes, variance report, wastage log, transfers.
- **Phone or tablet:** count mode (area by area, big number pad, barcode scan), receive a delivery, log waste.
- **POS and kitchen screen:** quick waste button, low-stock and out-of-stock notices.

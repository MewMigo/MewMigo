# MewMigo 12-Product Launch Catalog

Status: preparation draft — do not publish product links from this file.
Last reconciled: 2026-12-07

This is the owner-approved 12-product selection recovered from the November 20 project discussion. The live `products.js` catalog has not been replaced because the exact previously tested affiliate URLs were not present in the retrievable project record. Do not invent or reconstruct those URLs.

## Approved selection

| # | Product | Recorded price | Link / verification status |
|---:|---|---:|---|
| 1 | Granary Wi-Fi Automatic Feeder 5L | $89.99 | Previously tested link; exact URL needs recovery |
| 2 | Granary Smart Camera Feeder Single Bowl | $139.99 | Previously tested link; exact URL needs recovery |
| 3 | Polar Wet Food Feeder Black | $169.99 | Price matches user's correction; exact URL needs recovery |
| 4 | Granary Smart Feeder Dual Bowl | $99.99 in recovered product list | **Price conflict:** a later user correction recorded product #4 as $39.99. Confirm correct product/price mapping before publishing |
| 5 | Complete Feeding–Vision Bundle | $259.99 | Replacement product; previously tested working; exact URL needs recovery |
| 6 | Granary Slow Feeder Bowl | $19.99 | Previously tested link; exact URL needs recovery |
| 7 | Stainless Steel Fountain 3L | $39.99 | Previously tested link; exact URL needs recovery |
| 8 | Dockstream 2 Smart Fountain Plug-in | $79.99 | Previously tested link; exact URL needs recovery |
| 9 | Dockstream RFID Smart Fountain | $99.99 | Previously tested link; exact URL needs recovery |
| 10 | Dockstream RFID Replacement Filters 4-pack | $14.99 | Price matches user's correction; exact URL needs recovery |
| 11 | Scout Smart Camera Black | $99.99 | Previously tested link; exact URL needs recovery |
| 12 | Cove Pet Placemat Ivory/Small | $19.99 | Previously tested link; exact URL needs recovery |

## Owner constraints to preserve

- Launch exactly these 12 products; do not expand to the generic 30-item starter catalog.
- Defer Capsule Fountain.
- Exclude the broken Air Feeder and One RFID Feeder.
- Do not publish broken or unverified links.
- PETLIBRO affiliate links were sourced from the Impact product-catalog CSV `PETLIBRO-Products-512_CUSTOM.csv`, using its `link` column. Do not substitute Awin links for these PETLIBRO items.
- The user reported that all 10 remaining original affiliate links were tested successfully, and that the two replacement products (Granary Smart Feeder Dual Bowl and Complete Feeding–Vision Bundle) also worked. Exact URL strings were not available in the recovered record, so they must be retrieved from the original CSV/export or user-provided source before implementation.
- The user previously approved the product images shown in the project conversation. Do not substitute images or assume repository image permissions without checking the original assets and applicable affiliate-program rules.

## Remaining catalog work

- [ ] Recover the exact tested affiliate URLs from the original Impact export or source file.
- [ ] Resolve the #4 price/product mapping conflict before displaying a price.
- [ ] Reconfirm current prices against the approved source; retailer prices can change.
- [ ] Match the previously approved product images and verify permitted use.
- [ ] Validate each destination and final redirect immediately before launch.
- [ ] Only then replace the generic starter records in `products.js` with this 12-item catalog.

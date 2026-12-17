# Bakers Pride · WEST DIGITAL commercial concept

Independent wholesale bakery order portal demonstration for Bakers Pride. The company is unaffiliated with this concept. Built by adapting PROMRESERVE v1.0 and its English localization; the original projects are independent.

## Run locally

Requires Node.js 24+. No runtime dependencies.

```powershell
npm.cmd start
```

- Storefront: http://127.0.0.1:4182/
- B2B: http://127.0.0.1:4182/#/business
- Control: http://127.0.0.1:4182/#/control

Set BAKERS_PORT to change the localhost port. Use one browser profile to demonstrate the shared simulated workflow.

## Demo walkthrough

1. Browse 42 selected real bakery products in 13 categories or use the searchable B2B order sheet.
2. Add whole pieces, packs or boxes. The company publishes a catalog of over 300 products; this demonstration carries a curated selection.
3. Review the order, sample account and contact details, location, delivery date and requested delivery-by time. Add optional packing/delivery notes.
4. Submit a demo order. The cutoff is before 2 PM Central Monday–Friday; Saturday, Sunday and Monday orders close Friday. The earliest eligible date is calculated in America/Chicago. The prototype requires a subsequent eligible date at exactly 2 PM.
5. Open Control to confirm and reserve, start packing, mark packed, assign a simulated route, dispatch and confirm delivery.
6. Return to B2B to export CSV, view order history, or repeat the order for the next eligible date. The pack planner estimates whole order units from guests and servings.
7. Reset the demo from Control.

The account, contacts, locations, prices, pack formats, stock, costs, production processes, capacity and operational data are illustrative. Requests remain local. Actual orders, payments, account authentication, email and company data integrations are outside this concept. The current FAQ asks customers to contact the bakery for the delivery minimum and fees. The downloadable Excel product list contains an older address and numerical charge; the prototype uses the current website address and does not present that older charge as current.

## Research sources

- [Official homepage](https://www.bakerspridestl.com/)
- [Product catalog](https://www.bakerspridestl.com/products.aspx)
- [Ordering workflow](https://www.bakerspridestl.com/place-an-order.aspx)
- [FAQs and cutoff rules](https://www.bakerspridestl.com/faq.aspx)
- [Public Excel product list](https://www.bakerspridestl.com/documents/product-list.xls)
- [Official style sheet](https://www.bakerspridestl.com/assets/bp.css?v=13)

## Build and QA

Run `npm.cmd test`, `npm.cmd run lint`, and `npm.cmd run build`. The static site is emitted to `dist/` with relative assets for static subpath hosting. Browser testing requires a running preview and Playwright Core. Set BAKERS_PLAYWRIGHT to its package path, and optionally BAKERS_QA_URL for a different base URL.

See QA_REPORT.md, ARCHITECTURE.md and ASSET_LICENSES.md. Public demonstration: [GitHub Pages](https://dan2006190.github.io/bakers-pride-concept/). The published static build is kept at the root of the `gh-pages` branch.


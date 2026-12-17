# Architecture

The original PROMRESERVE static module boundaries, view composition, localStorage repository and hash navigation are preserved. Its English localization was copied into an independent project and adapted.

- data.ts — selected bakery products, demo selling units/servings, staging zones, sample locations and routes.
- domain.ts — existing cart, reservations, packing, dispatch, inventory and metrics. Central-time cutoff validation, piece-based route capacity and whole-package serving estimation.
- store.ts — isolated browser-local state under bakers-pride-demo.v1.
- commerce.js — public bakery catalog, checkout, pack planner and delivery guidance.
- business.js — searchable digital order sheet, account/location-based orders, status, repeat and CSV.
- control.js — order management, packing, inventory, demo production batches, routes, delivery and analytics.
- cinematic.js and public-editorial.js — static food-photo hero, category gallery and reused animation/navigation components.
- workspace.js and main.js — shared routing, event handling, dialogs and state.

The concept does not include a backend, authentication, real ERP export, route optimization, payment processing, production scheduling, expiration/lot tracking or real customer records. Those capabilities would require additional development and integration with Bakers Pride. The demo models inventory/packing and route capacity to illustrate order workflows. No new application modules were added.


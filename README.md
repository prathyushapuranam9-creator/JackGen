# Jacksfield — UI Demo

A premium AI creative platform UI demo built from `JACK_GEN_Award_Winning_UI_Design_Prompt.md`.
Zero dependencies, no build step — plain HTML/CSS/JS with hash routing.

## Run it

Open `index.html` directly in any modern browser, **or** serve it:

```
npx serve .        # or: python -m http.server
```

The app starts at the Splash screen → Landing page. Use **"Explore the live demo"** on the
Sign-in page to jump straight into the workspace as a demo user, or walk the full flow:
Register → Email verification → Onboarding → Dashboard.

## What's inside

| File | Purpose |
|---|---|
| `index.html` | Shell: ambient background, root, overlay/toast layers |
| `css/main.css` | Design system — tokens, components, motion, responsive rules |
| `js/data.js` | Mock data layer (projects, assets, templates, models, plans…) + persisted auth state |
| `js/ui.js` | Icon set, toasts, modals, drawers, menus, command palette, SVG charts |
| `js/pages.js` | All 27 screen renderers |
| `js/app.js` | Hash router, app shell (sidebar/topbar), auth guard |

## Screens (all 27, fully navigable)

Splash · Landing · Login · Register · Forgot password · Email verification · Onboarding ·
Dashboard · AI Workspace · Image Studio · Video Studio · Audio Studio · Chat Assistant ·
Projects · Asset Library · Template Marketplace · AI Models · Community · Notifications ·
Billing · Settings · Help Center · Profile · Global Search · Admin Panel · 404 · Success

## Highlights

- **Ctrl+K command palette** — search and jump anywhere
- Simulated generation flow in every studio (skeleton loaders → results, credits deduct live)
- Chat assistant with typing indicator and streamed replies
- Charts: 2-series area chart + bar chart (SVG, crosshair/hover tooltips; series colors
  CVD-validated against the `#111111` surface)
- Full component library: cards, tabs, tables, accordions, toasts, tooltips, modals,
  drawers, dropdowns, pagination, breadcrumbs, upload zones, empty states, skeletons
- Responsive from mobile (off-canvas sidebar) to ultra-wide
- Auth state persists in `localStorage` (`jackgen` key) — sign out from the avatar menu to reset

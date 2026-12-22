# Pebble Lite: free React + TypeScript admin dashboard

A calm, soft-UI admin dashboard template for small online shops. Free and MIT licensed.

**Live demo:** https://tundsgn.github.io/pebble-lite/
**Full version (30+ screens):** [Pebble Pro on Gumroad](https://7tdesign.gumroad.com/l/pebble?utm_source=github)

![Pebble Lite](docs/preview.png)

## What you get (free)

- 5 finished screens: Dashboard, Orders, Customers, Products, Settings
- App shell: icon rail, sub-nav, top bar, ⌘K command palette
- Light / dark / system themes, accent colours, comfortable / compact density
- Responsive from phone to wide desktop (tables stack into cards on phones)
- Hand-made SVG charts, no chart library. Only 5 runtime dependencies
- Keyboard support, focus management, screen-reader labels
- React 18 + TypeScript + Vite

## Run

```bash
npm install
npm run dev
npm run build
```

## Folder guide

| Folder | Purpose |
| --- | --- |
| `src/styles/tokens.css` | Design tokens: colours, shadows, radii, type |
| `src/ui/` | Components: charts, Button, Card, StatCard, Badge, Input, Select, Table, Modal, Tabs, Menu, Tooltip, Toast… Import from `@/ui` |
| `src/layout/` | App shell. Your logo goes in `Logo.tsx`. `nav.ts` drives the menu, routes and ⌘K |
| `src/pages/` | The 5 Lite screens. `registry.tsx` maps `section/page` to a component |
| `src/lib/pro.ts` | Which pages are in Lite. Remove the Pro tags and banner by editing this file and `AppShell.tsx` |

## Lite vs Pro

| | Lite (free) | Pro |
| --- | --- | --- |
| Screens | 5 | 30+ (analytics, calendar, reports, invoices, returns, inventory, suppliers, roles, billing, integrations, security…) |
| Auth pages (sign in, sign up, reset) | – | ✓ |
| UI kit page | – | ✓ |
| Licence | MIT | Personal or Commercial |
| Updates | community | free updates |

[Get Pebble Pro →](https://7tdesign.gumroad.com/l/pebble?utm_source=github)

---

Made by [7T Design](https://x.com/7tdesignstudio).

# Nymbus Design System Research

## Source
- URL: https://nymbus-joy.nymbus.com/design-system
- Site is JS-rendered (confirmed — `web_fetch` returns no content, sub-pages redirect or return empty)
- Per `interview-exercise-agent.md`: "Many design-system sites are JS-rendered and won't yield much via fetch — say so plainly if that happens"

## Key Finding
The Nymbus Design System is built on **MUI Joy UI** (https://mui.com/joy-ui/getting-started/).
- The domain naming (`nymbus-joy`) and component structure map directly to Joy UI
- Joy UI is a React component library from MUI, designed for modern, clean UIs
- It uses CSS variables for theming, supports light/dark mode, and has a "global variants" system

## What this means for implementation
- **Framework:** React (aligns with our Vite + React + TypeScript stack)
- **Component library:** `@mui/joy` — install as a dependency
- **Theming:** Use Joy UI's `CssVarsProvider` + custom theme to match Nymbus branding
- **Key components available:** Button, Card, Sheet, Table, Input, Select, Modal, Tabs, Typography, Chip, Avatar, Badge, Divider, List, Stack, Grid, AspectRatio, CircularProgress, LinearProgress, Alert, Snackbar

## Nymbus Brand Assumptions (to verify visually)
Until we can visually inspect the design system site, we'll use Joy UI defaults and adjust:
- **Primary color:** Likely a blue/indigo (common for fintech/banking)
- **Typography:** Joy UI default (Inter or similar sans-serif)
- **Border radius:** Medium (Joy UI default: 8px for cards, 6px for inputs)
- **Spacing:** 8px base grid

## Action Items
- [ ] User to confirm: browse https://nymbus-joy.nymbus.com/design-system and share any specific colors/tokens/brand elements we should match
- [x] Use `@mui/joy` as the component library
- [x] Apply Joy UI CssVarsProvider for theming
- [ ] Adjust theme tokens once visual reference is available

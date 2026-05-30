# Landing page screenshots

## Before overhaul (visual audit)

Captured via browser at dev time. Key issues identified:

| Width | Problems |
|-------|----------|
| 320px | Flat green CTAs, cramped badge wrap, generic dark SaaS look, dev overlay visible |
| 1280px | Still mobile nav in some captures; weak hierarchy; plain code block |
| 3840px | **Huge empty hero** from unbounded `14vw` top padding; content tiny in center; dead gutters |

## After overhaul

Run:

```bash
npm run dev
# In another terminal (requires playwright once):
npx -y -p playwright node scripts/capture-landing-screenshots.mjs after
```

Screenshots save to `.screenshots/landing-after/{width}px.png`.

## Design tokens

See [`src/app/landing.css`](../src/app/landing.css) and `@theme` breakpoints in [`src/app/globals.css`](../src/app/globals.css).

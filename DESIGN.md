# ArrLink UI conventions

The supplied Light Studio UI guidelines inform typography, semantic tokens,
compact corners, spacing and accessible inputs. Framework and application-shell
examples in that document target a Wails/Vue desktop app; this marketing site
retains React/Vite, its navigation and its light theme.

- Studio layout: warm cream canvas (`#f4f1e9`), white panels with 32px radius
  (`.panel`, `.panel-bleed`), warm charcoal ink (`#191715`), and burnt orange
  (`#c14d23`, matching `public/brand-mark.svg`) used as the brand accent. Tokens
  live in `src/index.css`; Tailwind maps through `tailwind.config.ts`.
- Sections open with a split header: a dot label on the left (`.dot-label`)
  and a medium-weight statement heading on the right (`.split-head`).
- Type pairs self-hosted Fontsource families: **Bricolage Grotesque** for display headings
  and wordmark (weight 500 with tight tracking), **Inter** for body copy, UI and inputs
  (16px), **Instrument Serif** (italic `.font-serif`) for headline accents, and
  **JetBrains Mono** for numbered markers, eyebrows, captions and code.
- Buttons are pills: black (`.button`), grey (`.button-soft`), white
  (`.button-light`). Icon actions are 44px circles (`.circle-button`).
- Motion: hero panel settles into a card on scroll, word and line reveals in
  the hero, marquees, and `.reveal` fade-ups (hidden only once `html.js` is
  set, so prerendered pages stay readable).
- Keep mobile layouts free of horizontal overflow. Reduce columns before
  shrinking text. Respect reduced motion preferences.
- The same `public/brand-mark.svg` powers the navigation, footer and favicon.
- Put client names near the top of the homepage. Distinguish client work from
  ArrLink-owned products. Do not invent logos, testimonials, numbers or outcomes.
- Technology descriptions explain what the tools are used for. Engagement cards
  connect a business problem to a concrete first deliverable.
- Contact links preselect the relevant engagement. Use inline errors and provide
  an email fallback; keep preferences optional.
- Portfolio graphics are labeled illustrations, not screenshots of delivered UI.

# verse-website

## Goal

The marketing page stays a static HTML/CSS/JS site. Slice 0 removes leftover editor code, meets WCAG 2.2 AA contrast for small text, and drops unused CSS and JS.

## Choices

- No framework. Keep `index.html`, `base.css`, `style.css`, and `app.js`.
- Remove the Perplexity inline-edit script. It is not part of the public page.
- `--color-text-faint` and primary-as-text meet 4.5:1 on `--color-bg`, `--color-surface`, and `--color-surface-2`.
- Favicon is the brand mark as an SVG data URL.
- Cursors are cream, ink, and orange brick PNGs, with the system cursor as fallback.
- `figcaption` is a direct child of `figure`.
- Dead rules go: duplicate `.header-cta`, no-op `.is-scrolled`, unused tokens, unused `.architecture-note` / `.c-key` / `.c-num`.

## Acceptance

| Id | Check |
| --- | --- |
| no-editor | `index.html` has no `data-pplx-inline-edit` script |
| contrast | Faint text and primary-as-text are at least 4.5:1 on the page backgrounds |
| favicon | The page declares a non-empty icon |
| figure | The hero mock `figcaption` is a child of `figure` |
| dead-css | Unused tokens and the no-op scrolled header path are gone |

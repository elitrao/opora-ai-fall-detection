# Design QA — OPORA EU market deck

- Source visual truth: `http://127.0.0.1:4174/#slide-1` (local IQ 1.4 reference, captured in the in-app browser)
- Implementation screenshot: `http://127.0.0.1:4173/?lang=ru#slide-1` (browser-rendered capture, tab 3)
- Viewport: 768 × 683 CSS px for the final constrained-desktop pass; user target also supports 1920 × 1080
- Density: deviceScaleFactor 1; both reference and implementation compared as browser-rendered CSS pixels
- State: dark theme, cover and TAM/SAM/SOM slide, RU and EN variants

## Full-view comparison evidence

The implementation preserves the reference's core visual system: Manrope, near-black background, orange emphasis, editorial display typography, fixed top/bottom navigation, slide progress, restrained card outlines and horizontal slide motion. IQ marks were intentionally replaced by OPORA branding, and the content density is higher because this is a market-intelligence deck rather than a product-update deck.

## Focused region comparison evidence

- Cover: checked title scale, orange emphasis, header/footer rhythm, background metrics and proof labels.
- Sizing: checked title visibility, range bars, numeric hierarchy, scenario toggle, bottom navigation and overflow behavior.
- Evidence drawer: checked source rows, competitor claims, calculator inputs and live results.

## Findings and comparison history

1. **P1 — cover title collided with background metrics**
   - Earlier evidence: first implementation capture at 1280 × 720 showed the orange title overlapping the large right-side metrics.
   - Fix: reduced the responsive display scale, constrained the title width and moved metrics into a compact horizontal row.
   - Post-fix evidence: the final cover capture shows a clean title block and a separate metric row.

2. **P2 — sizing slide could begin above the visible area on short viewports**
   - Earlier evidence: 768 × 683 capture showed the heading clipped because an overflowing flex column was vertically centered.
   - Fix: analytical slides now align from the top and scroll vertically when the viewport is too short.
   - Post-fix evidence: final sizing capture shows the complete heading and both TAM/SAM bands; SOM remains reachable by native scroll on the constrained viewport.

## Required fidelity surfaces

- Fonts and typography: passed — bundled Manrope Cyrillic/Latin, consistent weight and hierarchy, no truncation at target desktop size.
- Spacing and layout rhythm: passed — fixed chrome, editorial margins and card spacing match the source direction; short viewports scroll safely.
- Colors and visual tokens: passed — `#191919` background and IQ-derived orange emphasis are consistent and readable.
- Image and asset fidelity: passed — no source imagery was required; IQ logos were deliberately excluded to preserve OPORA branding.
- Copy and content: passed — RU/EN content is complete, figures match across languages, and facts/claims/assumptions are visibly separated.

## Primary interactions tested

- Slide dots, Previous/Next and keyboard-compatible slide structure
- RU/EN switch with query-string and local persistence
- Evidence drawer open/close
- Sources, competitors and model tabs
- Live TAM/SAM calculator
- Direct `#slide-N` routes
- Browser console checked: 0 errors, 0 warnings

## Follow-up polish

- P3: a future pass could add OPORA-specific photography or an approved brand mark when those assets exist.

final result: passed

# Soilcea Grower Website Concept

This is a separate grower-facing website concept for Soilcea, built from the consulting portfolio's strongest recommendations while preserving the original portfolio at the repository root.

The current implementation recreates the approved mockup as a real webpage instead of using the mockup as a blurry poster. It uses live HTML sections, clear text, working calculator controls, a real grower packet form, responsive layout, Soilcea imagery, the portfolio's 3D citrus tree asset, paper textures, handwritten-style annotations, proof cards, sticky notes, and full-width page sections.

## Purpose

- Convert citrus growers toward a CarriCea T1 planting conversation.
- Reframe the story around grove economics, HLB pressure, processor/lender/family due diligence, and practical next steps.
- Keep CRISPR and regulatory science present as proof, but not as the main sales frame.
- Reuse the portfolio's 3D citrus tree asset and Soilcea's current public imagery, team, articles, and grants.

## Local Preview

Run from this folder:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173/
```

The local server is needed because the page imports Three.js modules and loads the local GLB tree asset.

## Key Files

- `index.html` - page content and section structure
- `styles.css` - approved-mockup visual system recreated as responsive HTML/CSS
- `app.js` - 3D tree rendering, calculator behavior, print action, and grower packet form behavior
- `assets/soilcea-approved-homepage.png` - approved visual reference kept in the project, not used as the live page
- `assets/citrus-tree.glb` - extracted 3D tree model from the consulting portfolio
- `design-system/soilcea-grower-site/SOILCEA-DIRECTION.md` - project-specific design guardrails
- `visual-check.mjs` - Playwright viewport QA script

## QA

The visual QA script checks desktop, tablet, and mobile viewports for runtime errors, failed requests, canvas rendering, and horizontal overflow.

```bash
/Users/josh/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node visual-check.mjs
```

Screenshots are written to `screenshots/`.

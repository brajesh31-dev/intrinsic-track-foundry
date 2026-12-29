# Intrinsic Track Foundry

![Original Flange plate](site/art/flange.svg)

An independent editorial exhibition and real CSS Grid track investigation by Brajesh Kumar. A small fictional foundry provides the graphical metaphor; no real industrial parts, manufacturing measurements, clients or services are represented.

- [Live issue](https://brajesh31-dev.github.io/intrinsic-track-foundry/)
- [Native track bench](https://brajesh31-dev.github.io/intrinsic-track-foundry/lab.html)
- [Casting plates](https://brajesh31-dev.github.io/intrinsic-track-foundry/archive.html)
- [Model](docs/MODEL.md) · [Testing](docs/TESTING.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Design](docs/DESIGN.md) · [Provenance](docs/PROVENANCE.md)
- [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md)

## What this does

The browser creates its own explicit repeated columns. CSS uses actual repeat(auto-fill, minmax(pixel minimum, 1fr)) or auto-fit; changing the native range, number inputs, and repeat selector updates the draft immediately. The application reads computed gridTemplateColumns and real DOMRect positions. It compares them to a separate simplified model, without painting simulated empty cells. Auto-fill empty columns reserve room; auto-fit collapses empty ones and their adjacent gutters.

The launch recipe uses width 240px, minimum 96px, gap 12px, one item and auto-fill. Two tracks each measure 114px. Switching to auto-fit leaves one active 240px track and the other repeated track collapses to zero. Adding a second item reactivates the empty column. Increase the count to five; at the launch capacity there are three rows.

## Architecture

```mermaid
flowchart LR
  Controls[Native settings] --> Draft[Normalized draft]
  Draft --> CSS[Real CSS Grid]
  Draft --> Model[Bounded arithmetic]
  CSS --> Read[Computed tracks and DOMRects]
  Read --> Compare[Geometry receipt]
  Model --> Compare
  Draft --> Apply[Apply]
  Apply --> History[Immutable applied history]
  History --> Restore[Restore or undo]
  Restore --> Draft
```

The control values, computed style, child rectangles, model and applied recipe remain separate. Applying does not claim that any browser outside the tested Chromium fixture shares its exact subpixel rounding. Restore reapplies the selected recipe within the stage's current width cap.

## Interaction table

| Control | Range / meaning | Keyboard |
|---|---|---|
| Tray width | 240–720, capped by actual stage | Arrow keys, Home, End |
| Minimum | 80–144 CSS px | Number input arrows |
| Gap | 8–24 CSS px | Number input arrows |
| Castings | 1–8 | Number input arrows |
| Repeat | auto-fill or auto-fit | Native select |
| Apply | Remember draft | Enter / Space |
| Restore applied | Restore without adding history | Enter / Space |
| Undo | Previous applied recipe, max 32 | Enter / Space |
| Reset | Defaults and empty history | Enter / Space |

## Run and test

No installation is necessary for the static site. Serve the site directory using any local static HTTP server, then open its index page. ES modules may not run through a file URL. Node 24 executes the independent model tests with npm test. The browser contract is optional locally: install exact Playwright 1.62.1 with no save or lockfile, set CHROMIUM_PATH to an existing Chrome binary, then execute npm run test:browser. Pages workflow uses those same commands and will deploy only after passing. CodeQL covers JavaScript/TypeScript and Actions with full extraction enabled.

Four viewport widths (320, 390, 768, 1440) each run reduced motion and normal motion. The native controls, computed style, measured boxes, applied state and undo/reset are checked, not just text. The code has no runtime dependencies, network submission, persistence, user-generated data or audio.

## Scope and limitations

This is a lesson about one bounded regular Grid family, not the complete Grid layout algorithm. Tracks are equal flexible fractions; there are no explicit placements, spanning items, named lines, subgrid, masonry, maximum-content tracks, writing-mode variations, or unbounded item counts. The tray owns a definite width. At narrow screens user width is clamped; saved applied state retains its original recipe until another Apply. This protects the page rather than implying CSS Grid itself has a 240px lower limit.

The default demo is fictional. Recipe widths are CSS pixels, not screen-independent physical measurements. No industrial tolerance or real engineering claim. External technical references are optional navigation and not runtime dependencies.

## Verification and publishing boundary

Model oracle cases are checked independently against enumerated candidate capacity, simulated occupancy and spare-space distribution. Hosted tests run on a local loopback static server inside GitHub Actions, before the static artifact is deployed. Status is represented by actual workflow and repository state rather than prewritten success badges. Original artworks are source SVGs authored for this issue. No proprietary template files, fonts, assets or descriptions were imported. No npm release or license grant is implied by this source repository.

See the documents linked above for the exact arithmetic, failure diagnosis, accessibility boundaries and editorial rationale.

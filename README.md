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

## Verified deployment receipt · 29 December 2026

At [source revision a315085](https://github.com/brajesh31-dev/intrinsic-track-foundry/commit/a3150854e2135efe7346363d23a1e66bacab219e), the [Pages workflow](https://github.com/brajesh31-dev/intrinsic-track-foundry/actions/runs/52631926000) passed four Node model tests and all eight Chromium journeys (320, 390, 768 and 1440 CSS pixels under both motion preferences). [CodeQL](https://github.com/brajesh31-dev/intrinsic-track-foundry/actions/runs/52631925857) extracted all four tracked JavaScript files and both Actions files, and uploaded both analyses. Four security alert lists showed zero open alerts at review; this is not a guarantee against all defects. A separate published-model oracle passed 2,693,793 assertions over 192,400 layout settings, 865,800 cell geometries, 78 normalization and 115 history steps.

A separate live browser session measured actual native computed tracks and child rectangles. The empty tracks were real CSS tracks, not dummy elements:

| Recipe | Computed track widths in CSS pixels | Active / collapsed |
|---|---|---:|
| 240 / 96 / 12 / 1 / auto-fill | 114, 114 | 2 / 0 |
| 240 / 96 / 12 / 1 / auto-fit | 240, 0 | 1 / 1 |
| 240 / 96 / 12 / 2 / auto-fit | 114, 114 | 2 / 0 |
| 720 / 80 / 8 / 5 / auto-fit | 137.59, 137.59, 137.61, 137.59, 137.61, 0, 0, 0 | 5 / 3 |
| 720 / 80 / 8 / 5 / auto-fill | 83 each, eight tracks | 8 / 0 |

For the five-item auto-fit recipe, actual left offsets were 0, 145.59, 291.19, 436.80 and 582.39 CSS pixels. For auto-fill they were 0, 91, 182, 273 and 364. The receipt matched the model; draft settings changed actual geometry before Apply while preserving the saved recipe. Restore reinstated the five-item auto-fit recipe, Undo returned to the two-item recipe, and Reset returned opening settings and cleared history. There was no document horizontal overflow or application error in that session. Browser rounding may differ.

[Live track bench](https://brajesh31-dev.github.io/intrinsic-track-foundry/lab.html).

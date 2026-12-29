# Verification protocol

Model tests: independent enumerate-all-feasible-column-count oracle for 12,240 combinations of widths, minima, gaps, counts and repeat modes. For each feasible count the oracle sums repeated minima and gaps rather than using the closed formula. It simulates row-flow occupancy to decide visible tracks, distributes independent leftover width, walks cells using row and column counters, and checks rows. Boundary fixtures verify 311 vs 312 pixels, opening and collapsed tracks. Nearest-integer enumeration checks clamps and invalid parameters; a 40-commit history fixture verifies all 32 retained steps and frozen applied snapshots.

Browser: eight combinations of four widths and two motion settings. Begin with native CSS grid at 240/96/12/c1. Use native select keyboard ArrowDown to switch to auto-fit. Inspect computed style, actual DOM number of children, boxes relative to the grid, width, gap, zero tracks, rows and active/collapsed receipts. Add count through native number key, apply via Enter or tap, adjust width through ArrowRight, increase count, set small minima and gap, apply again, switch mode, restore, undo, use End on range to reach the real stage's current cap, reset. At every relevant stage compare actual geometry with an independent capacity/track calculation. This catches stale controls or simulated layouts. Actual row height96 and gap are also verified.

All local pages, images, document overflow, custom missing route, console errors and same-origin-only requests are covered. The browser fixture is a deterministic loopback server with a static allowlist and an explicit missing response. It does not inspect a screenshot and infer behavior.

CI uses a pinned setup-node and checkout; Node24; exact Playwright1.62.1 with ordinary install, no postinstall scripts, no browser download; existing Chrome path. Pages publishes only verified site. CodeQL scans both source and workflows with full JS extraction. Source claims should not exceed actual hosted run evidence.

Failure examples: if computed tracks omit zero, capture browser version and raw serialization; check spec/fixture before changing assertion. If a card overflows, inspect min-width and image max-width. If width cap is inconsistent, inspect stage.clientWidth and outer document overflow. For mismatch around a threshold, compare actual width and pixel gap before changing the model. If a browser test cannot operate the native control, report environment and reproduce manually; never substitute a programmatic receipt mutation.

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

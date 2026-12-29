# Bounded native-grid oracle

## Definitions
Input is width W, minimum m, equal gap g, count c and mode. Normalize to integer bounds W in [240,cap], m [80,144], g [8,24], c [1,8], with a valid mode. Cap must itself be an integer [240,720]. Non-finite numbers and unknown modes are rejected. Rounding uses Math.round before clamping. This is application-specific, not CSS parsing.

Calculate repetitions n = max(1,floor((W+g)/(m+g))). Since legal W≥240 and m≤144, a column always fits. Each candidate n must obey n*m+(n−1)*g≤W. The browser receives repeat(mode,minmax(mpx,1fr)) on a definite-width grid with row auto-placement. Item min-width is zero. No item spans, overlays or explicit placements exist.

With auto-fill k=n. With auto-fit k=min(c,n) because every active column is occupied before a second row begins. Collapsed count n−k. Remaining width after gaps is W−(k−1)g, so each visible column is t=(W−(k−1)g)/k. For auto-fill, trailing vacant columns have real flexible width; auto-fit keeps explicit zero-width collapsed columns in its computed serialization.

Cell i (0-based) has row floor(i/n), col i mod n, left col*(t+g), width t. If c<n and auto-fit, only columns 0..c−1 exist in cells, so the position formula remains valid. Rows ceil(c/n). This model omits row height by design; the fixture checks actual geometry of 96px rows and equal row gap.

## Worked receipts
240/96/12/c1 auto-fill: n=2,k=2,t=114, cells x=0 width114. Auto-fit: n=2,k=1,t=240, zero collapsed track represented in computed style, cell width240. c5 auto-fit: n=k=2; rows3 and cells x=0,126,0,126,0. Under width 311 the maximum count is2; at width312 three 96px tracks with two 12px gaps fit exactly.

## Comparison
Runtime independently reads actual computed pixel tracks and DOM rectangles. It checks repeated count, nonzero track count, actual item count, relative left and width against model within 0.2px. CSS engines can distribute fractional pixel units across tracks; the test tolerance accommodates that, not an arbitrary design error. Browser tests additionally verify zero tracks, row geometry, track width receipts and native controls.

## History
Apply stores a frozen shallow copy; primitives only. Previous applied state appends to a capped 32-entry list. Undo returns the previous applied recipe and removes its history entry. Restore does not add history. Reset returns launch parameters and an empty history. A cap change restricts draft width but does not implicitly save a new applied recipe. This preserves the distinction between a recipe and the current physical viewport.

## Non-goals
The model is not a complete Grid engine: no intrinsic content contribution, min-content/max-content, explicit placement, dense flow, named lines, mixed spans, subgrid, writing-mode changes, visual scaling or arbitrary custom CSS. Original plates are decorative vectors; they do not affect intrinsic minimum sizing because cards use min-width zero and constrained images.

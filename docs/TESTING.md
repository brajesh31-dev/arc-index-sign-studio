# Testing

Run `npm test` with Node 24. The independent finite oracle checks 10,080 parameter combinations: 5 lengths × 4 radii × 6 starts × 7 sweeps × 4 spacing fractions × 3 alignments. It compares actual angular slots and Cartesian points using independently expressed trigonometry, circle distance and exact bounds; also checks normalization, blank state, no-op, bounded history and reset.

The browser fixture uses pinned test-only Playwright and existing Chromium via CHROMIUM_PATH, with 1280/768/390/320 widths and both motion preferences. It tests native keyboard ranges and actual apply/touch, draft separation, SVG arc change, exact x and rotation, inspection and Undo/Reset, preset, zero characters, width overflow, error-free runtime and custom local 404. Hosted Pages verify precedes official deployment; CodeQL independently scans JS and Actions. Browser and deployed tests have not run at candidate preparation.

## Published verification · 29 December 2026

Initial checked main `a87fd75e29e92d5aab0b5619ef88592dd59da2ab` has 29 exact source files, four original SVG graphics, and one canonical studio/workbench page plus custom local 404. [Pages native/browser gate and deployment](https://github.com/brajesh31-dev/arc-index-sign-studio/actions/runs/52449919998) and [CodeQL](https://github.com/brajesh31-dev/arc-index-sign-studio/actions/runs/52449920039) succeeded. The independent in-memory geometry check included 52,416 glyph coordinates; separate local filesystem browser execution remained unavailable.

The actual public workbench displayed opening 14 glyphs, 458.15 arc length, 14.64° step, radius105, first F at (99.506700,74.177155) and tangent rotation −35.178571°. Native range keys set AB/radius130/start−180°/sweep300°/spacing100%/start alignment; the original receipt remained until Apply. The applied arc measured680.68 and step150.00°. Actual SVG A center (126.353524,34.429643), rotation −15°, B center (251.923882,251.923882), rotation135°. Inspecting slot2 reported B/45.00°/(251.92,251.92). Undo restored FORM IN MOTION, 14 glyphs, radius105 and center alignment; blank Apply produced zero glyphs and disabled inspection. Reset restored opening and disabled Undo; Halo preset produced HALO IN PAPER, 13 glyphs, radius120 and center alignment.

At the check, the actual GitHub security UI showed zero open Code scanning, Dependabot vulnerability, Malware and Secret scanning findings; only main, no open PRs or issues. This is point-in-time evidence, not a guarantee of absence of defects. Broad independent direct HTTP byte verification is not included.

## JavaScript source coverage follow-up · 29 December 2026

The earlier [CodeQL run 52450372521](https://github.com/brajesh31-dev/arc-index-sign-studio/actions/runs/52450372521) reported two JavaScript/TypeScript source files extracted, although this tree has four authored modules and fixtures. Its successful result is partial source coverage, not evidence of a scan of every file. The four sources have been formatted for readability with identical lexical tokens, and the CodeQL job enables the JavaScript extractor's documented inclusion of minified files. The geometry oracle, browser assertions and interaction behavior are unchanged. Full extraction is not claimed until the new hosted CodeQL log confirms inclusion of all four source files.

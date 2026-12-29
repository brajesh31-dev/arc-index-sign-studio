# Arc Index Sign Studio

![Original circular register](site/art/dial.svg)

Arc Index is a fictional design specimen studio and independently constructed circular lettering bench. An editorial archive of three original abstract studies leads to a real, local typographic instrument. It is not an actual sign company, a navigation aid, print-production recommendation or copied Framer template.

## Explore

- [Studio / archive and bench](site/index.html)
- [Geometry model](docs/MODEL.md)
- [Visual design and provenance](docs/DESIGN.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Verification](docs/TESTING.md)
- [Security](SECURITY.md) · [Contribution](CONTRIBUTING.md) · [Support](SUPPORT.md)

## Actual controls

| Field | Bound | Meaning |
| --- | --- | --- |
| Label | 0–18 ASCII uppercase letters, digits, space, period, ampersand, dash | Each character consumes one angular slot |
| Radius | 60–130 | Circle radius in SVG units |
| Start | −180°–180° | Start angle, clockwise from positive x |
| Sweep | 30°–300° | Usable arc |
| Spacing fraction | 50–100% | Portion of usable arc assigned to character slots |
| Alignment | start, center, end | Places the occupied arc inside the sweep |

Changing a draft does not alter applied geometry. Apply commits a normalized transaction. Undo restores an applied plate and the controls; history caps at 32. Reset restores the initial state and erases history. Identical Apply does not add history. Three independently authored study presets are available as transactions. The inspector reports each exact angle and Cartesian center; spaces have a slot but visually no ink.

```text
bounded native inputs → normalize draft → apply
          ↑                                ↓
      undo/reset                    layout pure model
                                           ↓
          selected slot ← SVG glyphs + arc path + receipt
```

The path and glyph positions share the same origin (160,160), radius and clockwise coordinates. Equal angular slots are not optical kerning. The rotational tangent is angle+90°, and dense configurations can overlap. No real signs, physical dimensions, navigation directions or manufacturing claims are represented. The design uses local system type only; all abstract vector artwork is original.

## Start

Use Node 24 with `npm test`, and serve `site` with a static HTTP server that supplies JS module MIME types. There is no runtime dependency or remote request. The hosted browser job uses an existing Chromium executable and pinned test-only Playwright. See [tests](docs/TESTING.md).

## Current verification boundary

Independent in-memory model checks cover 10,080 settings plus transaction and invalid-input contracts. [Hosted native/browser verification and Pages deployment](https://github.com/brajesh31-dev/arc-index-sign-studio/actions/runs/52449919998) and [CodeQL](https://github.com/brajesh31-dev/arc-index-sign-studio/actions/runs/52449920039) succeeded on 29 December 2026. The [live workbench](https://brajesh31-dev.github.io/arc-index-sign-studio/) was independently exercised with real native ranges, draft Apply, matching SVG coordinates, individual slot inspection, Undo, blank label, Reset and a preset. See [the recorded verification](docs/TESTING.md). No separate license, release or package registry availability is claimed.
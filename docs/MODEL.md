# Circular model

For n supported characters, occupied span W = S·T/100, where S is sweep and T the integer spacing fraction. If n=0, W=0. Slot step is W/n or 0. The vacant amount is S−W. The offset equals zero, half that amount, or the full amount for start, center or end alignment. Character i is centered at start+offset+(i+0.5)·step.

The coordinate convention is SVG y-down: x=160+r cos θ, y=160+r sin θ, in radians. The text is rotated θ+90 degrees about its individual point. SVG A command uses large-arc flag S>180 and clockwise sweep flag 1. The visible arc starts at normalized start and ends at start+S; analytic length 2πrS/360. Spaces retain their computed point. This is not a font metrics or glyph collision model.

Defaults: FORM IN MOTION, r105, start−155, sweep250, spacing82, center. For label AB, radius130, start−180, sweep300, fraction100, start alignment, first slot −105° and second 45°, step150°. Blank label yields 0 glyphs and disabled inspector.
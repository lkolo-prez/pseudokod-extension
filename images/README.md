# Icon Placeholder

This directory needs two icon files:

## 1. icon.png (Main Extension Icon)

**Requirements:**
- Size: 128x128 pixels
- Format: PNG with transparency
- Content: Symbol representing algorithms/pseudocode
- Style: Modern, clean, professional

**Suggestions:**
- Flowchart symbol
- Brackets/braces { }
- Assignment arrow ←
- Algorithm notation
- Code snippet visualization

**Tools to create:**
- GIMP (free): https://www.gimp.org/
- Inkscape (free): https://inkscape.org/
- Adobe Photoshop
- Figma (free online): https://www.figma.com/

## 2. file-icon.svg (File Type Icon)

**Current:** Placeholder SVG with ".ALG" text
**Format:** SVG vector graphic
**Size:** 16x16 pixels

**Suggestions for improvement:**
- Add document icon outline
- Use better typography
- Match VS Code's icon style
- Consider dark/light theme variants

## Quick Start

### For icon.png:

1. Create 128x128 canvas
2. Use blue (#1E90FF) as primary color
3. Add symbol (braces, arrow, or flowchart)
4. Export as PNG with transparency
5. Save as `icon.png` in this directory

### For file-icon.svg:

The current placeholder works but can be improved:
- Edit `file-icon.svg` in Inkscape or VS Code
- Refine the design to match VS Code style guide
- Test appearance in file explorer

## Example Color Palette

- Primary: #1E90FF (Dodger Blue)
- Secondary: #4169E1 (Royal Blue)
- Accent: #00CED1 (Dark Turquoise)
- Dark: #2C3E50 (Dark Gray Blue)
- Light: #ECF0F1 (Light Gray)

## Testing Icons

After creating icons:

1. Compile extension: `npm run compile`
2. Press F5 to test
3. Check:
   - Extension icon in Extensions panel
   - File icon in Explorer for `.alg` files
   - Icon clarity at different sizes

## Resources

- VS Code Icon Guidelines: https://code.visualstudio.com/api/references/extension-manifest
- Icon Design Tips: https://code.visualstudio.com/api/references/extension-guidelines
- Free Icons: https://www.flaticon.com/ (attribution required)

---

**Note:** Replace placeholder `file-icon.svg` and create `icon.png` before publishing to marketplace.

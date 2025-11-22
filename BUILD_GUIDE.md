# Building and Publishing Guide

## Prerequisites

1. **Node.js**: Install Node.js 18+ from [nodejs.org](https://nodejs.org/)
2. **Visual Studio Code**: VS Code 1.75.0 or higher

## Initial Setup

Navigate to extension directory:

```powershell
cd c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension
```

Install dependencies:

```powershell
npm install
```

This will install:
- TypeScript compiler
- VS Code extension types
- ESLint for code quality
- VSCE (VS Code Extension packaging tool)

## Development Workflow

### 1. Compile TypeScript

Compile once:
```powershell
npm run compile
```

Watch mode (auto-compile on changes):
```powershell
npm run watch
```

This creates `out/` directory with compiled JavaScript.

### 2. Test Extension Locally

**Method A: Press F5**
1. Open `pseudocode-extension/` folder in VS Code
2. Press `F5` (Run → Start Debugging)
3. New "Extension Development Host" window opens
4. Test extension features in the new window

**Method B: Install from VSIX**
1. Package extension: `npm run package`
2. Install: Extensions → "Install from VSIX..."
3. Select `pseudocode-sobol-1.0.0.vsix`

### 3. Validate Code Quality

Run linter:
```powershell
npm run lint
```

Fix auto-fixable issues:
```powershell
npm run lint -- --fix
```

## Creating Icons

Extension needs two icons:

### Main Icon (`images/icon.png`)

Requirements:
- Size: 128x128 pixels
- Format: PNG
- Content: Algorithm/code-related symbol
- Background: Transparent or solid color

### File Icon (`images/file-icon.svg`)

Requirements:
- Size: 16x16 pixels (vector)
- Format: SVG
- Content: Small `.alg` file representation
- Style: Simple, clear at small size

Create `images/` directory:
```powershell
New-Item -ItemType Directory -Path images
```

## Packaging for Distribution

### Create VSIX Package

```powershell
npm run package
```

This creates `pseudocode-sobol-1.0.0.vsix` file ready for distribution.

### Test VSIX

1. Uninstall any previous version
2. Install from VSIX: `Ctrl+Shift+P` → "Extensions: Install from VSIX..."
3. Reload VS Code
4. Test all features:
   - Syntax highlighting in `.alg` files
   - Snippets (type `alg` + Tab)
   - Commands (`Ctrl+Shift+V`, `Ctrl+Shift+A`)
   - Markdown code blocks with ` ```pseudocode `

## Publishing to Marketplace

### One-Time Setup

1. **Create Microsoft Account**: If you don't have one
2. **Get Personal Access Token (PAT)**:
   - Go to [Azure DevOps](https://dev.azure.com/)
   - User Settings → Personal Access Tokens → New Token
   - Name: "VS Code Publishing"
   - Organization: All accessible organizations
   - Scopes: Select "Marketplace (Manage)"
   - Copy token immediately (won't be shown again)

3. **Login to VSCE**:
```powershell
npx vsce login lkolo-prez
```
Paste your PAT when prompted.

### Publishing

First time:
```powershell
npm run publish
```

Or specify version:
```powershell
npx vsce publish 1.0.0
```

Update version and publish:
```powershell
npx vsce publish patch  # 1.0.0 → 1.0.1
npx vsce publish minor  # 1.0.0 → 1.1.0
npx vsce publish major  # 1.0.0 → 2.0.0
```

### After Publishing

Extension will be available at:
```
https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol
```

Users can install via:
1. VS Code Extensions (`Ctrl+Shift+X`)
2. Search "Pseudocode Sobol"
3. Click Install

## Version Management

Update version in `package.json`:
```json
"version": "1.0.1"
```

Or use npm:
```powershell
npm version patch  # 1.0.0 → 1.0.1
npm version minor  # 1.0.0 → 1.1.0
npm version major  # 1.0.0 → 2.0.0
```

## Distribution Without Marketplace

Share `.vsix` file directly:

1. Package: `npm run package`
2. Share `pseudocode-sobol-1.0.0.vsix` via:
   - GitHub Releases
   - Email
   - File sharing service
3. Recipients install: Extensions → "Install from VSIX..."

## Troubleshooting

### Compilation Errors

```powershell
# Clean and rebuild
Remove-Item -Recurse -Force out
npm run compile
```

### Extension Not Activating

Check:
1. `activationEvents` in package.json
2. `main` points to `./out/extension.js`
3. TypeScript compiled successfully

### Icons Not Showing

Verify:
1. `images/icon.png` exists (128x128)
2. `images/file-icon.svg` exists
3. Paths in package.json are correct

### VSCE Errors

Update VSCE:
```powershell
npm install -g @vscode/vsce
```

Verify package:
```powershell
npx vsce ls
```

## Scripts Reference

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run compile` | Compile TypeScript once |
| `npm run watch` | Compile on file changes |
| `npm run lint` | Check code quality |
| `npm run package` | Create VSIX package |
| `npm run publish` | Publish to marketplace |

## File Structure

```
pseudocode-extension/
├── src/                      # TypeScript source
│   ├── extension.ts          # Main activation
│   └── validator.ts          # Syntax validator
├── out/                      # Compiled JavaScript (generated)
├── syntaxes/                 # TextMate grammars
│   ├── pseudocode.tmLanguage.json
│   └── pseudocode-markdown.json
├── snippets/                 # Code snippets
│   ├── pseudocode.json
│   └── pseudocode-markdown.json
├── images/                   # Icons (create these)
│   ├── icon.png
│   └── file-icon.svg
├── language-configuration.json
├── package.json
├── tsconfig.json
├── .eslintrc.json
├── .vscodeignore
├── .gitignore
├── README.md
└── BUILD_GUIDE.md           # This file
```

## Next Steps

1. **Create icons** in `images/` directory
2. **Test locally** with F5
3. **Package**: `npm run package`
4. **Test VSIX** installation
5. **Publish** when ready

## Support

Issues and contributions: [github.com/lkolo-prez/algorytmy](https://github.com/lkolo-prez/algorytmy)

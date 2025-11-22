# VS Code Extension - Quick Start

## ✅ Extension is Ready!

Your VS Code extension **Pseudocode (Sobol Syntax)** has been successfully built and packaged.

📦 **Package:** `pseudocode-sobol-1.0.0.vsix` (17.24 KB)

## Installation

### Option 1: Install Locally (Recommended for Testing)

1. Open VS Code
2. Press `Ctrl+Shift+P`
3. Type: **Extensions: Install from VSIX...**
4. Select: `c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension\pseudocode-sobol-1.0.0.vsix`
5. Reload VS Code

### Option 2: Test in Development Mode

1. Open `pseudocode-extension/` folder in VS Code
2. Press **F5** (Run → Start Debugging)
3. New "Extension Development Host" window will open
4. Test the extension there

## Testing the Extension

### 1. Create New Algorithm File

- Press `Ctrl+Shift+N` → Creates new `.alg` file
- Or manually create file: `test.alg`

### 2. Try Snippets

Type these prefixes and press **Tab**:

```
alg       → Full algorithm template
for       → For loop
if        → If statement
while     → While loop
swap      → Swap two variables
```

### 3. Test Syntax Highlighting

Create `test.alg`:

```pseudocode
algorithm BubbleSort(A[0..n-1]) {
    for i ← 0 to n-2 do {
        for j ← 0 to n-2-i do {
            if A[j] > A[j+1] then {
                A[j] ↔ A[j+1]
            }
        }
    }
    return A
}
```

You should see colored syntax highlighting.

### 4. Test Commands

- **Insert Arrow**: `Ctrl+Shift+A` → Inserts `←`
- **Validate Syntax**: `Ctrl+Shift+V` → Checks syntax

### 5. Test Markdown Integration

Create `test.md`:

````markdown
# Bubble Sort Algorithm

```pseudocode
algorithm BubbleSort(A[0..n-1]) {
    for i ← 0 to n-2 do {
        for j ← 0 to n-2-i do {
            if A[j] > A[j+1] then {
                swap(A[j], A[j+1])
            }
        }
    }
}
```
````

The code block should have syntax highlighting.

## What's Included

✅ **Syntax Highlighting**
- Keywords: `algorithm`, `if`, `for`, `while`, `return`
- Operators: `←`, `+`, `-`, `*`, `/`, `<`, `>`
- Data types: `int`, `float`, `bool`, `array`
- Comments: `//`

✅ **27+ Code Snippets**
- Algorithm templates
- Control structures (if, for, while)
- Data structure operations
- Common patterns (swap, max, min)

✅ **3 Commands**
- Validate Syntax (`Ctrl+Shift+V`)
- Insert Arrow (`Ctrl+Shift+A`)
- New Algorithm File (`Ctrl+Shift+N`)

✅ **Markdown Support**
- Syntax highlighting in ` ```pseudocode ` blocks
- Markdown snippets for algorithm documentation

✅ **Configuration Options**
- `pseudocode.validateOnSave`: Auto-validate on save (default: true)
- `pseudocode.strictMode`: Strict syntax validation (default: true)
- `pseudocode.showWarnings`: Show style warnings (default: true)

## Known Limitations

⚠ **Icon Missing**: Extension works but doesn't have main icon (icon.png)
- File icon (`.alg`) is present
- To add main icon: See `images/README.md`

⚠ **Validation**: Currently checks basic syntax only
- Checks: algorithm structure, matching braces
- Doesn't check: variable declarations, type consistency

## Publishing to Marketplace

### Prerequisites

1. **Create Publisher Account**:
   - Go to: https://marketplace.visualstudio.com/manage
   - Sign in with Microsoft account
   - Create publisher: `lkolo-prez`

2. **Get Personal Access Token (PAT)**:
   - Go to: https://dev.azure.com/
   - User Settings → Personal Access Tokens
   - New Token with "Marketplace (Manage)" scope

### Publishing Steps

```powershell
cd c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension

# Login (first time only)
npx vsce login lkolo-prez
# Paste your PAT when prompted

# Publish
npm run publish
```

After publishing, extension will be available at:
```
https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol
```

Users can install via:
1. VS Code Extensions (`Ctrl+Shift+X`)
2. Search "Pseudocode Sobol"
3. Click Install

## Distributing Without Marketplace

Share the `.vsix` file directly:

1. **Via GitHub Releases**:
   - Upload `pseudocode-sobol-1.0.0.vsix` to GitHub Releases
   - Users download and install via "Install from VSIX..."

2. **Via File Sharing**:
   - Email, Google Drive, Dropbox, etc.
   - Recipients install via "Install from VSIX..."

3. **In Your Repository**:
   - Commit `.vsix` to repository (optional)
   - Users clone and install

## Updating the Extension

1. Make changes to source files (`src/*.ts`)
2. Update version in `package.json`:
   ```json
   "version": "1.0.1"
   ```
3. Compile: `npm run compile`
4. Package: `npm run package`
5. Test new `.vsix` file
6. Publish: `npm run publish` (if on marketplace)

## Troubleshooting

### Extension Doesn't Activate

- Check: Open `.alg` file to activate extension
- Verify: Output → Extensions → Check for errors

### Syntax Highlighting Not Working

- Reload VS Code: `Ctrl+Shift+P` → "Developer: Reload Window"
- Check file extension: Must be `.alg` or `.pseudo`

### Snippets Not Appearing

- Check language mode: Bottom right corner should show "Pseudocode"
- If not: Click language → Select "Pseudocode"

### Commands Not Working

- Check keybindings: File → Preferences → Keyboard Shortcuts
- Search: "pseudocode"

## Next Steps

### Before Publishing:

1. **Create Icon** (optional but recommended):
   - See: `images/README.md`
   - Create: `images/icon.png` (128x128)
   - Update: `package.json` → Add `"icon": "images/icon.png"`

2. **Test Thoroughly**:
   - Install `.vsix` locally
   - Test all features
   - Try in clean VS Code installation

3. **Update README** (optional):
   - Add screenshots
   - Add usage examples
   - Add troubleshooting tips

### After Publishing:

1. **Announce**:
   - Share on GitHub
   - Share with students
   - Post on social media

2. **Gather Feedback**:
   - GitHub Issues
   - Marketplace reviews
   - User suggestions

3. **Maintain**:
   - Fix bugs
   - Add features
   - Update documentation

## Resources

- **VS Code Extension API**: https://code.visualstudio.com/api
- **Publishing Guide**: https://code.visualstudio.com/api/working-with-extensions/publishing-extension
- **Extension Samples**: https://github.com/microsoft/vscode-extension-samples
- **This Repository**: https://github.com/lkolo-prez/algorytmy

## Support

For issues or questions:
- GitHub Issues: https://github.com/lkolo-prez/algorytmy/issues
- Repository Discussions: https://github.com/lkolo-prez/algorytmy/discussions

---

**Congratulations! Your extension is ready to use!** 🎉

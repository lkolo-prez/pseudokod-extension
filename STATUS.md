# 🎉 VS Code Extension - Pseudocode (Sobol Notation)

## ✅ Extension Successfully Created!

Your VS Code extension is **ready to install and publish**!

---

## 📦 What Was Built

### Extension Package
- **Name**: Pseudocode (Sobol Syntax)
- **File**: `pseudocode-sobol-1.0.0.vsix` (17.24 KB)
- **Publisher**: lkolo-prez
- **Location**: `pseudocode-extension/`

### Key Features
✅ **Syntax Highlighting** for `.alg` files  
✅ **27+ Code Snippets** (algorithm templates, loops, conditions)  
✅ **3 Commands** (validate syntax, insert arrow, new file)  
✅ **Markdown Integration** (syntax in ` ```pseudocode ` blocks)  
✅ **Keyboard Shortcuts** (Ctrl+Shift+V, Ctrl+Shift+A, Ctrl+Shift+N)  
✅ **Configuration Options** (validate on save, strict mode)  

### Pseudocode Syntax Rules
Based on **Mariusz Sobol's notation** (Pedagogical University of Krakow):
- Assignment: `←` arrow (not `=`)
- Blocks: `{ }` braces (not "begin/end")
- Keywords: `algorithm`, `if`, `then`, `for`, `to`, `do`, `while`, `return`
- Arrays: 0-indexed with range notation `A[0..n-1]`

---

## 🚀 Quick Installation

### Install Locally (Recommended)

```powershell
# In VS Code:
# 1. Press Ctrl+Shift+P
# 2. Type: Extensions: Install from VSIX...
# 3. Select: pseudocode-extension/pseudocode-sobol-1.0.0.vsix
# 4. Reload VS Code
```

### Test in Development Mode

```powershell
# 1. Open pseudocode-extension/ folder in VS Code
# 2. Press F5
# 3. Test in Extension Development Host window
```

---

## 📚 Documentation

| File | Purpose |
|------|---------|
| **QUICK_START.md** | Installation, testing, publishing guide |
| **BUILD_GUIDE.md** | Development, compilation, packaging |
| **README.md** | User documentation (marketplace) |
| **images/README.md** | Icon creation instructions |

---

## 🧪 Testing the Extension

### 1. Create Algorithm File
```powershell
# Method A: Use command
Ctrl+Shift+N → New algorithm file

# Method B: Manual
# Create test.alg with content:
```

```pseudocode
algorithm Test(n) {
    for i ← 0 to n-1 do {
        print(i)
    }
}
```

### 2. Try Snippets
Type prefix + **Tab**:
- `alg` → Algorithm template
- `for` → For loop
- `if` → If statement
- `swap` → Swap variables

### 3. Use Commands
- `Ctrl+Shift+V` → Validate syntax
- `Ctrl+Shift+A` → Insert arrow `←`
- `Ctrl+Shift+N` → New `.alg` file

### 4. Test in Markdown
Create `test.md`:

````markdown
```pseudocode
algorithm Example() {
    // your code
}
```
````

Should have syntax highlighting in code block.

---

## 🌐 Publishing to Marketplace

### Prerequisites

1. **Microsoft Account** (for marketplace)
2. **Personal Access Token (PAT)** from Azure DevOps
   - Go to: https://dev.azure.com/
   - Create token with "Marketplace (Manage)" scope

### Publishing Steps

```powershell
cd c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension

# Login (first time)
npx vsce login lkolo-prez
# Enter your PAT

# Publish
npm run publish
```

Extension will be available at:
```
https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol
```

**Note**: Before publishing, consider creating `images/icon.png` (128x128) for better presentation.

---

## 📁 Project Structure

```
pseudocode-extension/
├── src/                          # TypeScript source
│   ├── extension.ts              # Main activation logic
│   └── validator.ts              # Syntax validator
├── out/                          # Compiled JavaScript
│   ├── extension.js
│   └── validator.js
├── syntaxes/                     # TextMate grammars
│   ├── pseudocode.tmLanguage.json
│   └── pseudocode-markdown.json
├── snippets/                     # Code snippets
│   ├── pseudocode.json           # 27+ snippets
│   └── pseudocode-markdown.json
├── images/                       # Icons
│   ├── file-icon.svg             # ✅ File icon
│   ├── icon-temp.svg             # Temp main icon (SVG)
│   └── README.md                 # Icon instructions
├── package.json                  # Extension manifest
├── tsconfig.json                 # TypeScript config
├── language-configuration.json   # Language rules
├── LICENSE                       # MIT License
├── README.md                     # User documentation
├── QUICK_START.md               # This file
├── BUILD_GUIDE.md               # Developer guide
└── pseudocode-sobol-1.0.0.vsix  # 📦 Installable package
```

---

## ⚠️ Known Limitations

1. **Main Icon Missing**: Extension works but has no main icon in Extensions panel
   - Solution: Create `images/icon.png` (128x128) and update `package.json`
   - File icon (`.alg`) works correctly

2. **Basic Validation**: Syntax validator checks structure only
   - Checks: algorithm blocks, matching braces
   - Doesn't check: variable types, declarations

3. **No IntelliSense**: Auto-completion not implemented yet
   - Use snippets instead (type prefix + Tab)

---

## 🔄 Updating the Extension

```powershell
# 1. Edit source files in src/
# 2. Update version in package.json
# 3. Compile
npm run compile

# 4. Create new package
npm run package

# 5. Test locally
# Install new .vsix file

# 6. Publish update (if on marketplace)
npm run publish
```

---

## 🎓 For Students

Your students can now:

1. **Install from VSIX** (share the file):
   - Download `.vsix` file
   - VS Code → Install from VSIX
   - Start coding algorithms

2. **Wait for Marketplace** (after you publish):
   - VS Code → Extensions (`Ctrl+Shift+X`)
   - Search "Pseudocode Sobol"
   - Click Install

3. **Use in GitHub** (with repository):
   - Clone: https://github.com/lkolo-prez/algorytmy
   - Install extension from `pseudocode-extension/`
   - Work with algorithms in `workspace/`

---

## 🎯 Next Steps

### Immediate (Optional):
- [ ] Create professional icon (`images/icon.png`)
- [ ] Test extension in clean VS Code install
- [ ] Add screenshots to README

### Short-term:
- [ ] Share `.vsix` file with students
- [ ] Gather feedback
- [ ] Fix any bugs

### Long-term:
- [ ] Publish to VS Code Marketplace
- [ ] Add IntelliSense support
- [ ] Improve validator
- [ ] Add more snippets

---

## 📖 Resources

- **Extension API**: https://code.visualstudio.com/api
- **Publishing Guide**: https://code.visualstudio.com/api/working-with-extensions/publishing-extension
- **Repository**: https://github.com/lkolo-prez/algorytmy
- **Marketplace**: https://marketplace.visualstudio.com/vscode

---

## 🤝 Support

For questions or issues:
- **GitHub Issues**: https://github.com/lkolo-prez/algorytmy/issues
- **Documentation**: Check README.md and BUILD_GUIDE.md

---

## ✨ Summary

You now have a **fully functional VS Code extension** for teaching pseudocode:

✅ **Package created**: `pseudocode-sobol-1.0.0.vsix`  
✅ **Syntax highlighting**: For `.alg` files and Markdown  
✅ **27+ snippets**: Quick algorithm templates  
✅ **3 commands**: Validate, insert arrow, new file  
✅ **Ready to install**: Share with students immediately  
✅ **Ready to publish**: Publish to marketplace when ready  

**Congratulations! Extension is complete and ready to use!** 🎉

---

*Created: $(Get-Date -Format "yyyy-MM-dd")*  
*Location: `c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension\`*

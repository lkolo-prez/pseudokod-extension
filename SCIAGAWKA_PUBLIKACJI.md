# ⚡ Szybka Ściągawka - Publikacja Rozszerzenia

## 🔑 Najważniejsze linki

| Co | Link |
|----|------|
| **Azure DevOps** | https://dev.azure.com/ |
| **Marketplace Publishers** | https://marketplace.visualstudio.com/manage/publishers/ |
| **Twoje rozszerzenie** | https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol |
| **Dokumentacja** | https://code.visualstudio.com/api/working-with-extensions/publishing-extension |

---

## 📝 Przed publikacją (jednorazowo)

### 1. Azure DevOps - Utwórz organizację
```
1. Wejdź: https://dev.azure.com/
2. Zaloguj się kontem Microsoft
3. Utwórz organizację (np. "lkolo-prez-org")
```

### 2. Azure DevOps - Wygeneruj PAT Token
```
1. Kliknij ikonę profilu → Personal access tokens
2. New Token
3. Name: "VS Code Extension Publishing"
4. Organization: "All accessible organizations" ⚠️
5. Scopes: Custom → Show all scopes → Marketplace (Manage) ✅
6. Create
7. SKOPIUJ TOKEN NATYCHMIAST! (nie zobaczysz go ponownie)
```

### 3. Marketplace - Utwórz Publisher
```
1. Wejdź: https://marketplace.visualstudio.com/manage/publishers/
2. Zaloguj się tym samym kontem Microsoft
3. Create publisher
4. ID: "lkolo-prez" (musi pasować do package.json)
5. Name: "LKP" (wyświetlana nazwa)
6. Create
```

### 4. vsce - Zaloguj Publisher
```powershell
cd c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension
npx vsce login lkolo-prez
# Wklej PAT token
```

**✅ Gotowe! Teraz możesz publikować.**

---

## 🚀 Publikacja (pierwsze wydanie)

### Metoda 1: Automatyczna (zalecana)
```powershell
cd c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension
npm run publish
```

### Metoda 2: Ręczna przez portal
```powershell
# 1. Utwórz pakiet
npm run package

# 2. Wejdź na: https://marketplace.visualstudio.com/manage/publishers/lkolo-prez
# 3. New extension → Visual Studio Code
# 4. Przeciągnij: pseudocode-sobol-1.0.0.vsix
# 5. Upload
```

---

## 🔄 Aktualizacja rozszerzenia

### Automatyczna wersja (zalecane)
```powershell
cd c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension

# Patch: 1.0.0 → 1.0.1 (bugfixy)
npx vsce publish patch

# Minor: 1.0.0 → 1.1.0 (nowe funkcje)
npx vsce publish minor

# Major: 1.0.0 → 2.0.0 (breaking changes)
npx vsce publish major
```

### Ręczna wersja
```powershell
# 1. Edytuj package.json
"version": "1.0.1"

# 2. Skompiluj
npm run compile

# 3. Opublikuj
npm run publish
```

---

## 🛠️ Przydatne komendy

### Rozwój
```powershell
cd c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension

# Zainstaluj zależności
npm install

# Skompiluj TypeScript
npm run compile

# Skompiluj w trybie watch (auto-kompilacja)
npm run watch

# Sprawdź kod (linter)
npm run lint
```

### Pakietowanie
```powershell
# Utwórz .vsix
npm run package

# Utwórz .vsix dla konkretnej platformy
npx vsce package --target win32-x64
npx vsce package --target darwin-arm64
npx vsce package --target linux-x64
```

### Publikacja
```powershell
# Opublikuj (używa wersji z package.json)
npm run publish

# Opublikuj z konkretną wersją
npx vsce publish 1.0.1

# Opublikuj z auto-incrementem
npx vsce publish patch   # 1.0.0 → 1.0.1
npx vsce publish minor   # 1.0.0 → 1.1.0
npx vsce publish major   # 1.0.0 → 2.0.0
```

### Zarządzanie
```powershell
# Zaloguj publisher
npx vsce login lkolo-prez

# Wyloguj publisher
npx vsce logout lkolo-prez

# Zobacz szczegóły rozszerzenia
npx vsce show lkolo-prez.pseudocode-sobol

# Lista plików w pakiecie
npx vsce ls

# Wycofaj rozszerzenie z Marketplace (można przywrócić)
npx vsce unpublish lkolo-prez.pseudocode-sobol

# USUŃ rozszerzenie permanentnie (NIEODWRACALNE!)
npx vsce unpublish lkolo-prez.pseudocode-sobol --force
```

---

## 🧪 Testowanie

### Test lokalny (Development Host)
```powershell
# 1. Otwórz folder rozszerzenia w VS Code
code c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension

# 2. Naciśnij F5 (lub Run → Start Debugging)
# 3. Testuj w nowym oknie "Extension Development Host"
```

### Test instalacji VSIX
```powershell
# Zainstaluj z pliku
code --install-extension pseudocode-sobol-1.0.0.vsix

# Odinstaluj
code --uninstall-extension lkolo-prez.pseudocode-sobol

# Lista zainstalowanych rozszerzeń
code --list-extensions
```

### Test z Marketplace
```
1. Otwórz VS Code
2. Ctrl+Shift+X (Extensions)
3. Wyszukaj: "Pseudocode Sobol"
4. Install
```

---

## 📊 Monitorowanie

### Statystyki
```
Portal: https://marketplace.visualstudio.com/manage/publishers/lkolo-prez

Zobacz:
- 📈 Liczba instalacji
- ⭐ Oceny i recenzje
- 📊 Acquisition Trend
- 💬 Q&A (pytania użytkowników)
```

### Sprawdź wersję w Marketplace
```
Link: https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol
```

---

## ⚠️ Najczęstsze błędy

| Błąd | Przyczyna | Rozwiązanie |
|------|-----------|-------------|
| `403 Forbidden` | Zły PAT token | Wygeneruj nowy PAT z `Marketplace (Manage)` |
| `401 Unauthorized` | PAT nie ma `All accessible organizations` | Wygeneruj nowy PAT z poprawnym scope |
| `Publisher not found` | Publisher ID w package.json nie pasuje | Sprawdź ID w Marketplace i zaktualizuj package.json |
| `Extension already exists` | Nazwa rozszerzenia zajęta | Zmień `name` w package.json |
| `SVG images not allowed` | Ikona jest SVG | Użyj PNG (128x128) dla głównej ikony |
| `Too many tags` | Więcej niż 30 keywords | Ogranicz keywords do max 30 |

---

## 🔗 Udostępnianie użytkownikom

### Link Marketplace
```
https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol
```

### Instrukcja dla użytkowników
```
1. Otwórz VS Code
2. Ctrl+Shift+X
3. Wyszukaj: "Pseudocode Sobol"
4. Kliknij: Install
```

### Badge dla README.md
```markdown
[![VS Marketplace](https://img.shields.io/visual-studio-marketplace/v/lkolo-prez.pseudocode-sobol)](https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol)
```

---

## 📁 Struktura plików

```
pseudocode-extension/
├── package.json              ← Konfiguracja (WAŻNE!)
├── src/                      ← Kod TypeScript
├── out/                      ← Skompilowany JS
├── syntaxes/                 ← Gramatyki
├── snippets/                 ← Snippety
├── images/                   ← Ikony
├── README.md                 ← Widoczne w Marketplace
├── LICENSE                   ← Wymagane
├── CHANGELOG.md              ← Zalecane
└── pseudocode-sobol-x.x.x.vsix ← Pakiet do instalacji
```

---

## 📋 Checklist publikacji

### Przed pierwszą publikacją:
- [ ] ✅ Rozszerzenie działa lokalnie (F5)
- [ ] ✅ package.json ma poprawne: name, publisher, version
- [ ] ✅ README.md opisuje rozszerzenie
- [ ] ✅ LICENSE dodany
- [ ] ⏳ Organizacja w Azure DevOps utworzona
- [ ] ⏳ PAT token wygenerowany (Marketplace Manage)
- [ ] ⏳ Publisher utworzony w Marketplace
- [ ] ⏳ vsce zalogowany: `npx vsce login`

### Przed każdą aktualizacją:
- [ ] Zaktualizuj `version` w package.json
- [ ] Zaktualizuj CHANGELOG.md
- [ ] Przetestuj zmiany (F5)
- [ ] Skompiluj: `npm run compile`
- [ ] Opublikuj: `npm run publish`

---

## 💡 Przydatne wskazówki

### Pre-release (beta)
```powershell
# Wersje pre-release dla testerów
npx vsce publish --pre-release
```

### Platform-specific
```powershell
# Różne pakiety dla różnych platform
npx vsce publish --target win32-x64 linux-x64 darwin-arm64
```

### Sponsorship
```json
// W package.json:
"sponsor": {
  "url": "https://github.com/sponsors/lkolo-prez"
}
```

---

## 📞 Pomoc

| Problem | Kontakt |
|---------|---------|
| Problemy techniczne | https://github.com/lkolo-prez/algorytmy/issues |
| Problemy z Marketplace | https://marketplace.visualstudio.com/manage → Contact Microsoft |
| Dokumentacja vsce | https://github.com/microsoft/vscode-vsce |
| VS Code API | https://code.visualstudio.com/api |

---

## 🎯 TL;DR - Najszybsza ścieżka

```powershell
# 1. Setup (jednorazowo)
# - Utwórz organizację: https://dev.azure.com/
# - Wygeneruj PAT: Personal access tokens → Marketplace (Manage)
# - Utwórz publisher: https://marketplace.visualstudio.com/manage/

# 2. Zaloguj (jednorazowo)
cd c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension
npx vsce login lkolo-prez
# Wklej PAT

# 3. Opublikuj
npm run publish

# 4. Sprawdź
# https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol

# 5. Udostępnij
# Studenci wyszukują "Pseudocode Sobol" w VS Code Extensions
```

---

**🎉 To wszystko! Powodzenia z publikacją! 🚀**

*Więcej szczegółów: PRZEWODNIK_PUBLIKACJI.md*

# 🚀 Przewodnik Publikacji Rozszerzenia w VS Code Marketplace

## Kompletny proces publikacji rozszerzenia "Pseudocode (Sobol Syntax)"

---

## 📋 KROK 1: Przygotowanie - Co już masz

✅ **Gotowe:**
- Rozszerzenie: `pseudocode-sobol-1.0.0.vsix` (17.65 KB)
- Kod źródłowy w: `c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension\`
- Package.json z publisher: `lkolo-prez`
- Dokumentacja (README.md)
- Licencja (LICENSE - MIT)

⚠️ **Do zrobienia przed publikacją (opcjonalne):**
- [ ] Ikona 128x128 (`images/icon.png`) - ZALECANE
- [ ] Zrzuty ekranu do README
- [ ] Testowanie na czystej instalacji VS Code

---

## 📋 KROK 2: Utworzenie organizacji w Azure DevOps

### 2.1 Utwórz organizację

1. **Przejdź do**: https://dev.azure.com/
2. **Zaloguj się** kontem Microsoft (tym samym, którego będziesz używać do publikacji)
3. **Kliknij**: "Create new organization" lub "Start free"
4. **Nazwa organizacji**: Wybierz nazwę (np. `lkolo-prez-org` lub `vscode-extensions`)
   - ⚠️ Nazwa organizacji ≠ nazwa publisher (może być inna)
5. **Region**: Wybierz najbliższy (np. Europe)
6. **Kliknij**: "Continue"

### 2.2 Rezultat
Będziesz miał URL organizacji: `https://dev.azure.com/{twoja-organizacja}/`

---

## 📋 KROK 3: Utworzenie Personal Access Token (PAT)

### 3.1 Wejdź w ustawienia

1. **Otwórz**: https://dev.azure.com/{twoja-organizacja}/
2. **Kliknij** na ikonę profilu (prawy górny róg)
3. **Wybierz**: "Personal access tokens" (lub "Osobiste tokeny dostępu")

### 3.2 Utwórz nowy token

1. **Kliknij**: "New Token" (lub "+ New Token")
2. **Wypełnij formularz**:

   **Name**: `VS Code Extension Publishing` (lub dowolna nazwa)
   
   **Organization**: `All accessible organizations` ⚠️ WAŻNE!
   
   **Expiration**: 
   - Opcja 1: `Custom defined` → ustaw datę (np. 1 rok)
   - Opcja 2: `90 days` (będziesz musiał odnowić)
   
   **Scopes**: `Custom defined`
   - ⚠️ **Kliknij**: "Show all scopes" (na dole)
   - **Znajdź**: "Marketplace" (przewiń w dół)
   - ✅ **Zaznacz**: `Marketplace > Manage` (tylko to!)

3. **Kliknij**: "Create"

### 3.3 Skopiuj token

**⚠️ BARDZO WAŻNE:**
- Token zostanie pokazany **TYLKO RAZ**!
- **Skopiuj go NATYCHMIAST** i zapisz w bezpiecznym miejscu
- Przykładowy token wygląda tak: `abcd1234efgh5678ijklmnopqrstuvwxyz1234567890abcdefgh`

```
Token: ___________________________________________
```

**Zapisz token w bezpiecznym miejscu! (np. menedżer haseł)**

---

## 📋 KROK 4: Utworzenie Publisher w Marketplace

### 4.1 Przejdź do zarządzania publisherami

1. **Otwórz**: https://marketplace.visualstudio.com/manage/publishers/
2. **Zaloguj się** tym samym kontem Microsoft (co w Azure DevOps)

### 4.2 Utwórz publisher (jeśli nie istnieje)

1. **Kliknij**: "Create publisher" (lewa strona)
2. **Wypełnij formularz**:

   **ID**: `lkolo-prez` ⚠️ MUSI PASOWAĆ DO package.json!
   - To jest identyfikator (nie można zmienić po utworzeniu)
   - Musi być unikalne w całym Marketplace
   - Jeśli zajęte, użyj np. `lkolo-prez-edu` lub `lkolodziej`
   
   **Name**: `LKP` lub `Łukasz Kołodziej` (wyświetlana nazwa)
   - To może być twoje prawdziwe imię/firma
   - Można zmienić później
   
   **Email**: (opcjonalnie)
   
   **Website**: (opcjonalnie) `https://github.com/lkolo-prez`

3. **Kliknij**: "Create"

### 4.3 Weryfikacja publisher przez vsce

**Teraz połączymy vsce z twoim publisher:**

```powershell
cd c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension

# Zaloguj się (wklej PAT token gdy zostaniesz zapytany)
npx vsce login lkolo-prez
```

**Zostaniesz zapytany o token:**
```
Personal Access Token for publisher 'lkolo-prez': 
```

**Wklej token** (nie zobaczysz go podczas wpisywania - to normalne!)

**Oczekiwany wynik:**
```
The Personal Access Token verification succeeded for the publisher 'lkolo-prez'.
```

✅ **Gotowe!** Publisher jest zweryfikowany.

---

## 📋 KROK 5: Publikacja rozszerzenia

### 5.1 Ostatnie sprawdzenie przed publikacją

```powershell
cd c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension

# Sprawdź package.json
Get-Content package.json | Select-String -Pattern "publisher|version|name"
```

**Upewnij się:**
- ✅ `"publisher": "lkolo-prez"` (lub twoje ID)
- ✅ `"version": "1.0.0"`
- ✅ `"name": "pseudocode-sobol"`

### 5.2 Publikacja - METODA 1 (Zalecana - automatyczna)

```powershell
# Publikuj bezpośrednio
npm run publish
```

Lub bez npm:
```powershell
npx vsce publish
```

### 5.3 Publikacja - METODA 2 (Ręczna przez portal)

Jeśli automatyczna publikacja nie działa:

1. **Upewnij się, że masz VSIX:**
   ```powershell
   npm run package  # Jeśli jeszcze nie masz
   ```

2. **Otwórz**: https://marketplace.visualstudio.com/manage/publishers/lkolo-prez

3. **Kliknij**: "New extension" → "Visual Studio Code"

4. **Przeciągnij** plik `pseudocode-sobol-1.0.0.vsix` lub kliknij "Browse" i wybierz

5. **Kliknij**: "Upload"

### 5.4 Oczekiwany wynik publikacji

```
Publishing lkolo-prez.pseudocode-sobol@1.0.0...
Successfully published lkolo-prez.pseudocode-sobol@1.0.0!
Your extension will live at https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol
```

⏳ **Uwaga**: Może potrwać 5-15 minut, zanim rozszerzenie pojawi się w Marketplace!

---

## 📋 KROK 6: Weryfikacja publikacji

### 6.1 Sprawdź w przeglądarce

**Otwórz**: https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol

**Powinieneś zobaczyć:**
- ✅ Nazwę rozszerzenia: "Pseudocode (Sobol Syntax)"
- ✅ Opis
- ✅ README
- ✅ Przycisk "Install"
- ✅ Liczbę instalacji (0 na początku)

### 6.2 Sprawdź w VS Code

1. **Otwórz VS Code**
2. **Ctrl+Shift+X** (Extensions)
3. **Wyszukaj**: "Pseudocode Sobol"
4. **Powinieneś zobaczyć** swoje rozszerzenie z Marketplace!

### 6.3 Zainstaluj z Marketplace

1. W VS Code Extensions wyszukaj "Pseudocode Sobol"
2. **Kliknij**: "Install"
3. **Przetestuj** wszystkie funkcje

---

## 📋 KROK 7: Zarządzanie rozszerzeniem

### 7.1 Portal zarządzania

**URL**: https://marketplace.visualstudio.com/manage/publishers/lkolo-prez

**Możesz:**
- 📊 Zobaczyć statystyki (instalacje, oceny)
- 📝 Edytować opis
- 🔄 Opublikować aktualizację
- ❌ Wycofać rozszerzenie (unpublish)
- 🗑️ Usunąć rozszerzenie (remove)

### 7.2 Aktualizacja rozszerzenia (przyszłość)

Gdy będziesz chciał wydać wersję 1.0.1:

```powershell
cd c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension

# Metoda 1: Automatyczny patch (1.0.0 → 1.0.1)
npx vsce publish patch

# Metoda 2: Automatyczny minor (1.0.0 → 1.1.0)
npx vsce publish minor

# Metoda 3: Automatyczny major (1.0.0 → 2.0.0)
npx vsce publish major

# Metoda 4: Konkretna wersja
npx vsce publish 1.0.1
```

---

## 🎯 Checklist przed publikacją

### Wymagane (MUST):
- [x] ✅ Package.json z poprawnym publisher
- [x] ✅ README.md z opisem
- [x] ✅ LICENSE
- [x] ✅ Działające rozszerzenie (.vsix)
- [ ] ⏳ Konto Azure DevOps
- [ ] ⏳ Personal Access Token (PAT)
- [ ] ⏳ Publisher utworzony w Marketplace

### Zalecane (RECOMMENDED):
- [ ] 📸 Ikona 128x128 (`images/icon.png`)
- [ ] 📸 Zrzuty ekranu w README
- [ ] 📝 CHANGELOG.md
- [ ] 🧪 Testowanie na czystej instalacji VS Code
- [ ] 📊 Przykłady użycia w README

### Opcjonalne (OPTIONAL):
- [ ] 🎨 Banner color w package.json
- [ ] 🏷️ Categories i keywords
- [ ] 🔗 Repository link w package.json
- [ ] 📺 GIF/video demo

---

## ⚠️ Najczęstsze problemy i rozwiązania

### Problem 1: "403 Forbidden" podczas publikacji

**Przyczyna**: Zły PAT token lub złe uprawnienia

**Rozwiązanie:**
1. Sprawdź czy PAT ma scope `Marketplace (Manage)`
2. Sprawdź czy PAT ma `All accessible organizations`
3. Wygeneruj nowy PAT i zaloguj ponownie:
   ```powershell
   npx vsce login lkolo-prez
   ```

### Problem 2: "Publisher 'xyz' not found"

**Przyczyna**: Publisher ID w package.json nie pasuje do utworzonego

**Rozwiązanie:**
1. Sprawdź ID w Marketplace: https://marketplace.visualstudio.com/manage/publishers/
2. Zaktualizuj `package.json`:
   ```json
   "publisher": "prawidlowe-id"
   ```

### Problem 3: "Extension 'name' already exists"

**Przyczyna**: Nazwa rozszerzenia jest zajęta

**Rozwiązanie:**
1. Zmień `name` w package.json na unikalne (np. `pseudocode-sobol-edu`)
2. Lub zmień `displayName` (nie wpływa na ID)

### Problem 4: Token wygasł

**Rozwiązanie:**
1. Wejdź do Azure DevOps
2. Wygeneruj nowy PAT
3. Zaloguj się ponownie: `npx vsce login lkolo-prez`

---

## 📞 Pomoc i wsparcie

### Oficjalne zasoby:
- **Dokumentacja**: https://code.visualstudio.com/api/working-with-extensions/publishing-extension
- **Marketplace Support**: https://marketplace.visualstudio.com/manage/publishers/ → "Contact Microsoft"
- **GitHub Issues**: https://github.com/microsoft/vscode-vsce/issues

### Twoje zasoby:
- **Repository**: https://github.com/lkolo-prez/algorytmy
- **Lokalna dokumentacja**: Zobacz `QUICK_START.md` i `BUILD_GUIDE.md`

---

## 🎉 Po publikacji

### 1. Podziel się z użytkownikami:

**Marketplace link:**
```
https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol
```

**Instrukcja dla studentów:**
```
1. Otwórz VS Code
2. Ctrl+Shift+X (Extensions)
3. Wyszukaj: "Pseudocode Sobol"
4. Kliknij: Install
5. Utwórz plik test.alg i zacznij pisać!
```

### 2. Dodaj badge do README w repozytorium:

```markdown
[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/lkolo-prez.pseudocode-sobol)](https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/lkolo-prez.pseudocode-sobol)](https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol)
[![Rating](https://img.shields.io/visual-studio-marketplace/r/lkolo-prez.pseudocode-sobol)](https://marketplace.visualstudio.com/items?itemName=lkolo-prez.pseudocode-sobol)
```

### 3. Monitoruj:

- 📊 Statystyki instalacji
- ⭐ Oceny i recenzje
- 🐛 Zgłoszenia problemów (GitHub Issues)
- 💡 Sugestie użytkowników

---

## 📝 Podsumowanie kroków

```
1. ✅ Masz gotowe rozszerzenie (.vsix)
2. ⏳ Utwórz organizację w Azure DevOps → https://dev.azure.com/
3. ⏳ Wygeneruj PAT token z scope "Marketplace (Manage)"
4. ⏳ Utwórz publisher w Marketplace → https://marketplace.visualstudio.com/manage/
5. ⏳ Zaloguj vsce: npx vsce login lkolo-prez
6. ⏳ Opublikuj: npm run publish
7. ⏳ Sprawdź: Marketplace i VS Code Extensions
8. 🎉 Gotowe! Udostępnij link studentom
```

---

## 🚀 Teraz twoja kolej!

**Zacznij od KROKU 2** (Azure DevOps) i postępuj po kolei.

Powodzenia! 🎓✨

---

*Data utworzenia: 22 listopada 2025*
*Lokalizacja: c:\Users\kolod\Desktop\LKP\02_PO\algorytmy\pseudocode-extension\PRZEWODNIK_PUBLIKACJI.md*

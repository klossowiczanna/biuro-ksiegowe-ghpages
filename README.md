# 📊 Nova Tax & Accounting — Nowoczesne Biuro Rachunkowe & Doradztwo Podatkowe

Kompleksowy, interaktywny serwis internetowy dla cyfrowego biura rachunkowego oraz biura doradztwa podatkowego **Nova Tax & Accounting**. Projekt został stworzony z myślą o najwyższych standardach UX/UI (Glassmorphism, Bento Grid, płynny Dark/Light Mode, responsywność oraz mikro-animacje).

---

## 🌟 Główny Zakres i Funkcjonalności

1. **Interaktywny Kalkulator Usług Księgowych**:
   - Wybór formy prawnej i rozliczenia: **Ryczałt ewidencjonowany**, **KPiR (Podatkowa Księga Przychodów i Rozchodów)** oraz **Pełna Księgowość (Spółki / Księgi Handlowe)**.
   - Płynna regulacja liczby dokumentów miesięcznych (1–150+) oraz liczby zatrudnionych pracowników (0–25+).
   - Automatyczne przeliczanie szacowanej kwoty miesięcznej w czasie rzeczywistym z płynną animacją numeryczną.
   - Przycisk *"Zamów tę wycenę"*, który natychmiastowo przenosi wybraną specyfikację do formularza kontaktowego.

2. **Interaktywny Weryfikator Gotowości KSeF 2026**:
   - Dedykowany test weryfikacyjny dla przedsiębiorców sprawdzający stopień przygotowania firmy na e-faktury (Krajowy System e-Faktur).
   - Dynamiczny wynik punktowy z natychmiastową generacją rekomendacji oraz kolejnych kroków wdrożeniowych.

3. **Licznik Terminów Podatkowych (Live Countdown)**:
   - Automatyczne wyliczanie pozostałych dni do najbliższych ustawowych terminów płatności i deklaracji:
     - **ZUS** (do 20. dnia miesiąca),
     - **PIT / Zaliczka na podatek dochodowy** (do 20. dnia miesiąca),
     - **VAT & JPK_V7** (do 25. dnia miesiąca).

4. **Wielozadaniowy Motyw Wizualny (Dark & Light Mode)**:
   - Płynne przełączanie między ciemnym i jasnym motywem graficznym.
   - Zapamiętywanie wybranego trybu w `localStorage` przeglądarki.

5. **Nowoczesny Formularz Kontaktowy & Konsultacyjny**:
   - Bezpośrednie zgłoszenia na bezpłatną 15-minutową konsultację podatkową.
   - Wbudowana walidacja oraz powiadomienia o wysłaniu zapytania.

---

## 🛠 Stos Technologiczny (Tech Stack)

- **Frontend**:
  - **HTML5**: Semantyczna struktura, tagi Open Graph, responsywny viewport.
  - **CSS3**: Zmienne CSS (`custom properties`), efekty szkła (`glassmorphism`), układ Bento Grid, animacje keyframe.
  - **JavaScript (ES6+)**: Logika kalkulatora, quizu KSeF, przelicznik dni w kalendarzu podatkowym, natywny silnik filtrowania i zdarzeń.
  - **Lucide Icons**: Wektorowa biblioteka ikon.
  - **Google Fonts**: *Plus Jakarta Sans* (treść główna) oraz *Outfit* (nagłówki).

- **Backend / Server**:
  - **Node.js** + **Express.js**: Serwowanie plików statycznych oraz obsługa środowiska uruchomieniowego.

---

## 🚀 Uruchomienie Projektu Lokalnie

### Wymagania:
- **Node.js** (wersja 18 lub nowsza)
- **npm** (wersja 9 lub nowsza)

### Instrukcja krok po kroku:

1. **Pobranie zależności**:
   ```bash
   npm install
   ```

2. **Uruchomienie w trybie deweloperskim**:
   ```bash
   npm run dev
   ```

3. **Uruchomienie produkcyjne**:
   ```bash
   npm start
   ```

Aplikacja uruchomi się pod adresem: `http://localhost:3000`.

---

## 📂 Struktura Plików w Projekcie

```text
├── .github/
│   └── workflows/
│       └── static.yml       # Konfiguracja automatycznego wdrażania na GitHub Pages
├── index.html               # Główny dokument HTML ze strukturą serwisu
├── styles.css               # Style CSS, system zmiennych motywów oraz animacje
├── app.js                   # Logika interaktywna (kalkulator, KSeF, kalendarz, dark mode)
├── server.js                # Serwer Express.js do obsługi aplikacji
├── package.json             # Menedżer pakietów i skrypty startowe
└── README.md                # Dokumentacja projektu
```

---

© 2026 Nova Tax & Accounting. Wszelkie prawa zastrzeżone.


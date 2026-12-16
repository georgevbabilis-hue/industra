# industra. — Τεχνική Υποστήριξη Βιομηχανικού Εξοπλισμού (PWA)

Δοκιμαστική Progressive Web App για αιτήματα τεχνικής υποστήριξης βιομηχανικού εξοπλισμού. Πλήρως στατική (HTML/CSS/JS), χωρίς backend — **κανένα στοιχείο δεν αποθηκεύεται ή αποστέλλεται**.

## Λειτουργίες
- Πολυτελές UI (ink + gold), Noto Serif Display + Inter, ελληνικά (`lang="el"`)
- Υπηρεσίες με accordion και ζωντανή αναζήτηση χωρίς τόνους
- Φόρμα αιτήματος με πλήρη έλεγχο εγκυρότητας, μηνύματα στα ελληνικά, κωδικό αναφοράς `IND-YYYY-NNNNN`
- Διαδραστικός χάρτης Leaflet (τοπικά αρχεία) με 2 σημεία, χρυσές καρφίτσες, συγχρονισμό λίστας–χάρτη
- Αξιολόγηση ευχρηστίας (4 ερωτήσεις, μέσος όρος, 3 χρονόμετρα)
- Σελίδα Design System, 404, εγκατάσταση ως εφαρμογή, λειτουργία εκτός σύνδεσης (service worker)

## Δομή αρχείων
```
industra/
├── index.html  services.html  request.html  map.html
├── usability.html  design-system.html  404.html
├── manifest.webmanifest  sw.js  .nojekyll  README.md
├── css/style.css
├── js/app.js  services.js  request.js  map.js  usability.js
├── vendor/leaflet/leaflet.js  leaflet.css
└── assets/icon-192.png  icon-512.png  icon-512-maskable.png  apple-touch-icon.png  favicon-32.png
```

## Τοπική εκτέλεση
Μην ανοίγεις τα αρχεία με `file://` (δεν λειτουργούν ο service worker και ο χάρτης). Από τον φάκελο του έργου:
```bash
python3 -m http.server 8080
# ή
npx serve .
```
Άνοιξε `http://localhost:8080`.

## Δημοσίευση στο GitHub Pages
1. Ανέβασε όλα τα αρχεία στη ρίζα του αποθετηρίου (branch `main`).
2. GitHub → **Settings** → **Pages**.
3. **Source**: «Deploy from a branch» · **Branch**: `main` · **Folder**: `/ (root)` → **Save**.
4. Περίμενε 1–2 λεπτά. Η εφαρμογή θα είναι στο `https://<username>.github.io/industra/`.
5. Το `.nojekyll` εξασφαλίζει ότι όλα τα αρχεία σερβίρονται αυτούσια. Όλες οι διαδρομές είναι σχετικές (`./`), άρα λειτουργεί σε υποφάκελο.

## Εγκατάσταση
- **Android (Chrome):** μενού ⋮ → «Εγκατάσταση εφαρμογής» / «Προσθήκη στην αρχική οθόνη».
- **iOS (Safari):** κουμπί Κοινοποίησης → «Προσθήκη στην οθόνη Αφετηρίας».

## Αντιμετώπιση προβλημάτων
- **Ο χάρτης είναι γκρι / σφάλμα 403 στα tiles:** οι διακομιστές του OpenStreetMap απορρίπτουν αιτήματα χωρίς έγκυρο Referer. Δοκίμασε **μόνο μέσω https** (GitHub Pages) ή `http://localhost`, ποτέ με `file://`. Το `map.html` ορίζει `<meta name="referrer" content="strict-origin-when-cross-origin">` ώστε να στέλνεται σωστός Referer. Αν αποτύχουν πάνω από 5 tiles, εμφανίζεται ειδοποίηση και τα σημεία παραμένουν διαθέσιμα στη λίστα.
- **Δεν βλέπω τις αλλαγές μου:** ο service worker κρατά cache. Άλλαξε το `CACHE` στο `sw.js` (π.χ. `industra-v2`) ή κάνε hard refresh / «Clear site data».
- **Δεν εμφανίζεται «Εγκατάσταση»:** απαιτείται https και σωστή φόρτωση του `manifest.webmanifest`.

# Rundum Media – Website

Statische Website (HTML/CSS/JS), keine Installation nötig.

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Leistungen, Branchen, Preise, Ablauf, FAQ, Kontakt |
| `impressum.html` | Impressum (rot markierte Stellen ausfüllen) |
| `datenschutz.html` | Datenschutzerklärung nach Schweizer DSG (rot markierte Stellen ausfüllen) |
| `style.css` | Design (Farben oben: `:root` = Nacht, `[data-theme=light]` = Tag) |
| `main.js` | Menü, Kontaktformular, Vorher-Nachher-Regler |
| `theme.js` | Tag-/Nacht-Modus (Knopf in der Navigation, Wahl wird im Browser gespeichert) |
| `demo360.js` | 360°-Rundgang (zwei Räume, Hotspots), zeigt die Panoramen aus `img/` |
| `img/` | Alle Fotos (aktuell KI-generierte Symbolbilder von Higgsfield) |
| `vendor/three.min.js` | 3D-Bibliothek three.js r128 (MIT-Lizenz, siehe `vendor/three-LICENSE.txt`), lokal eingebunden |
| `favicon.svg` | Browser-Icon |

## Vor dem Veröffentlichen anpassen

1. **E-Mail-Adresse:** `hallo@rundum-media.ch` in `index.html`, `main.js`, `impressum.html` und `datenschutz.html` ersetzen, falls du eine andere nutzt.
2. **Impressum & Datenschutz:** alle rot markierten Stellen (`class="todo"`) ausfüllen.
3. **Preise** in `index.html` im Abschnitt `id="preise"` prüfen.
4. **Kontaktformular:** Gratis-Konto bei [Formspree](https://formspree.io) oder [Web3Forms](https://web3forms.com) erstellen und die Adresse in `main.js` bei `FORM_ENDPOINT` eintragen. Ohne Eintrag öffnet das Formular das E-Mail-Programm des Besuchers.
5. **Referenzen:** Sobald du echte Projekte hast, einen Abschnitt mit Bildern/Videos ergänzen (nur echte Arbeiten und echte Kundenstimmen verwenden).

## Eigene Fotos einsetzen

Alle Bilder liegen im Ordner `img/`. Aktuell sind es KI-generierte Symbolbilder (auf der Seite so gekennzeichnet). Sobald du echte Projekte hast, ersetzt du sie einfach durch Fotos mit dem gleichen Dateinamen:

| Datei | Wo | Format |
|---|---|---|
| `img/reel-1.jpg` | Handy-Reel, 1. Bild (Wohnung) | Hochformat 9:16, z. B. 1080×1920 |
| `img/reel-2.jpg` | Handy-Reel, 2. Bild (Zürich von oben) | Hochformat 9:16 |
| `img/reel-3.jpg` | Handy-Reel, 3. Bild (Betrieb/Handwerk) | Hochformat 9:16 |
| `img/vorher.jpg` | Vorher-Nachher-Regler, links (Drohnenfoto) | Querformat 4:3, z. B. 1600×1200 |
| `img/nachher.jpg` | Vorher-Nachher-Regler, rechts (KI-Visualisierung) | gleicher Ausschnitt wie vorher.jpg |
| `img/hero.jpg` | Grosses Bild oben im Nachtmodus (Gebäude rechts, links Platz für Text) | Breitformat 21:9, z. B. 2240×960 |
| `img/hero-tag.jpg` | Gleiches Bild im Tagmodus | gleicher Ausschnitt wie hero.jpg |
| `img/brot.jpg` | Website-Beispiel „Bäckerei Muster“, grosses Bild | 4:3 |
| `img/zopf.jpg`, `img/nusstorte.jpg`, `img/laden.jpg` | Website-Beispiel, drei kleine Bilder unten | 4:3, z. B. 480×360 |
| `img/branche-immobilien.jpg`, `branche-hotel.jpg`, `branche-kmu.jpg`, `branche-bau.jpg` | Abschnitt „Für wen wir arbeiten“ | 4:3, z. B. 800×600 |
| `img/pano-wohnen.jpg`, `img/pano-schlafen.jpg` | 360°-Rundgang | 360°-Panorama 2:1 (equirektangulär), z. B. 4096×2048, direkt aus der 360°-Kamera |

**Eigener 360°-Rundgang:** Exportiere das Panorama aus der App deiner 360°-Kamera als JPG (2:1) und ersetze die Datei. Die Punkte im Rundgang stellst du in `demo360.js` oben bei `ROOMS` ein: `u` ist die Position von links nach rechts im Bild (0 bis 1), `v` von oben nach unten (0 bis 1). Beispiel: ein Fenster in der Bildmitte hat `u: .5, v: .5`.

Tipp: Bilder vorher auf unter 300 KB komprimieren (z. B. mit squoosh.app). KI-generierte Bilder als Symbolbild kennzeichnen, solange es keine echten Kundenprojekte sind.

## Online stellen (Schweizer Hosting empfohlen)

- **Infomaniak** oder **Hostpoint**: Domain `rundum-media.ch` + Webhosting buchen, alle Dateien per FTP/Dateimanager hochladen.
- **Gratis-Alternative:** Netlify oder Cloudflare Pages – Ordner hochladen, eigene Domain verbinden.

## Lokal ansehen

Der 360°-Rundgang lädt Bilder per WebGL und funktioniert deshalb **nicht per Doppelklick** (`file://`), sondern nur über einen Webserver. Lokal z. B. im Ordner `website` ausführen:

```bash
python3 -m http.server 8000
```

Danach `http://localhost:8000` im Browser öffnen. Online (Hosting) funktioniert alles automatisch.

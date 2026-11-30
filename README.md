# reha-nachsorge-weserbergland.de

Website der Reha-Nachsorge **„Gut zurück nach Hause“** – ein Angebot von de Boer und Fachpflegedienst Weserbergland.
Reine HTML-Seite, gehostet kostenlos über GitHub Pages. Kein CMS, keine Cookies, kein Tracking.

---

## 🚦 Ampel pflegen – nur wenn sich etwas ändert

1. Diesen Link öffnen (als Lesezeichen / auf dem Home-Bildschirm speichern):
   **https://github.com/boehle-biz/reha-nachsorge-weserbergland/edit/main/daten/ampel.txt**
2. Farbe ändern: `gruen`, `gelb` oder `rot`
3. Unten auf **Commit changes** tippen → nochmals **Commit changes**.

Nach ca. 1–2 Minuten ist die Ampel auf https://reha-nachsorge-weserbergland.de/sozialdienste.html aktuell.

**Gut zu wissen**
- **Kein Datum pflegen:** Die Website zeigt automatisch „Unverändert seit …“ mit dem Datum der letzten Änderung.
- **Intensivpflege-WG:** eigene Zeile `Intensivpflege-WG: gruen`. Optional `WG-Hinweis: 1 Platz frei ab 15.12.`
- `Hinweis:` ist freiwillig, z. B. `Hinweis: Zwischen den Jahren bitte immer telefonisch anfragen.`
- Neue Leistungsart? In jedem Gebiet eine Zeile ergänzen – die Tabelle bekommt automatisch eine neue Spalte. Neues Gebiet? Block mit `[Gebietsname]` anlegen.
- Wer die Ampel pflegen darf: GitHub-Konto anlegen und unter *Settings → Collaborators* einladen (z. B. PDL und Stellvertretungen).
- Jede Änderung wird mit Name und Uhrzeit gespeichert (*History*).

---

## 📄 Anmeldebogen

Liegt unter `downloads/anmeldebogen.pdf`. Neue Fassung? Einfach eine Datei mit genau diesem Namen hochladen (*Add file → Upload files*) – sie ersetzt die alte.
Fehlt die Datei, zeigt die Seite automatisch „Anmeldebogen gern auf Anfrage per Fax“.

---

## 💬 Info-Assistent (Chatbot)

Läuft komplett im Browser – keine KI, kein Server, keine Speicherung, keine Kosten. Er fragt keine Gesundheits- oder Kontaktdaten ab und verweist bei Konkretem auf das Case Management.

- Texte pflegen: `assets/chatbot.js`, Abschnitt „Wissensbasis“ (`THEMEN`).
- Auf anderen Websites (z. B. deboer-pflegedienst.de) einbinden – diese Zeile vor `</body>` einfügen:

```html
<script src="https://reha-nachsorge-weserbergland.de/assets/chatbot.js" defer></script>
```

---

## ⚙️ Einmalige Einrichtung

**GitHub Pages einschalten**
*Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.*
Unter *Custom domain* steht durch die Datei `CNAME` bereits `reha-nachsorge-weserbergland.de`. Nach der DNS-Einrichtung **Enforce HTTPS** anhaken.

**DNS beim Domain-Anbieter**

| Typ   | Name | Wert                |
|-------|------|---------------------|
| A     | @    | 185.199.108.153     |
| A     | @    | 185.199.109.153     |
| A     | @    | 185.199.110.153     |
| A     | @    | 185.199.111.153     |
| CNAME | www  | boehle-biz.github.io |

Bestehende A-/AAAA-Einträge für `@` (Parkseite des Anbieters) vorher löschen.
`pflegepunkt.eu` beim Anbieter als Weiterleitung (301) auf `https://reha-nachsorge-weserbergland.de` einrichten.

---

## ✅ Vor dem Livegang

- [ ] Impressum: gelb markierte Stellen ergänzen (Registergericht Fachpflegedienst, USt-ID)
- [ ] Datenschutz: DSB eintragen, Text vom Datenschutzbeauftragten prüfen lassen
- [ ] Logos ergänzen (Ordner `assets/`)
- [ ] Einverständnis-/Schweigepflicht-Text im Anmeldebogen vom Datenschutzbeauftragten prüfen lassen
- [ ] Ampel mit echten Werten füllen
- [ ] QR-Codes auf den Flyern auf die neue Domain umstellen, Links von deboer-pflegedienst.de und Fachpflegedienst-Website setzen

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Seite für Patienten und Angehörige |
| `sozialdienste.html` | Seite für Sozialdienste mit Ampel |
| `daten/ampel.txt` | **Die Ampel – nur diese Datei wird regelmäßig geändert** |
| `assets/ampel.js` | liest die Ampel-Datei ein (nicht ändern) |
| `assets/style.css` | Farben und Gestaltung wie die Flyer |
| `impressum.html`, `datenschutz.html` | Rechtstexte |

# reha-nachsorge-weserbergland.de

Website der Reha-Nachsorge **„Gut zurück nach Hause“** – ein Angebot von de Boer und Fachpflegedienst Weserbergland.
Reine HTML-Seite, gehostet kostenlos über GitHub Pages. Kein CMS, keine Cookies, kein Tracking.

---

## 🚦 Ampel pflegen (am Handy, ca. 1 Minute)

1. Diesen Link öffnen (als Lesezeichen / auf dem Home-Bildschirm speichern):
   **https://github.com/boehle-biz/reha-nachsorge-weserbergland/edit/main/daten/ampel.txt**
2. `Stand:` auf das heutige Datum setzen, z. B. `Stand: 02.12.2026`
3. Farben ändern: `gruen`, `gelb` oder `rot`
4. Unten auf **Commit changes** tippen → nochmals **Commit changes**.

Nach ca. 1–2 Minuten ist die Ampel auf https://reha-nachsorge-weserbergland.de/sozialdienste.html aktuell.

**Gut zu wissen**
- Ist der `Stand` älter als **7 Tage**, zeigt die Website automatisch den Hinweis „möglicherweise nicht aktuell – bitte anrufen“. Also lieber regelmäßig das Datum erneuern, auch wenn sich nichts ändert (Vorschlag: jeden Montag).
- `Hinweis:` ist freiwillig, z. B. `Hinweis: Zwischen den Jahren bitte immer telefonisch anfragen.`
- Neue Leistungsart? Einfach in jedem Gebiet eine Zeile ergänzen, z. B. `Intensivpflege: gelb` – die Tabelle bekommt automatisch eine neue Spalte.
- Neues Gebiet? Einen neuen Block mit `[Gebietsname]` anlegen.
- Wer die Ampel pflegen darf: GitHub-Konto anlegen und unter *Settings → Collaborators* einladen (z. B. PDL und Stellvertretungen).
- Jede Änderung wird mit Name und Uhrzeit gespeichert (*History*) – nachvollziehbar, wer wann was geändert hat.

---

## 📄 Anmeldebogen

Liegt unter `downloads/anmeldebogen.pdf`. Neue Fassung? Einfach eine Datei mit genau diesem Namen hochladen (*Add file → Upload files*) – sie ersetzt die alte.
Fehlt die Datei, zeigt die Seite automatisch „Anmeldebogen gern auf Anfrage per Fax“.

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

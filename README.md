# SGS Kfz-Sachverständiger Koblenz – Website

Statische Website (HTML, CSS, JavaScript) – ohne PHP, ohne Server, ohne laufende Kosten.
Geeignet für GitHub Pages.

## Ordnerstruktur

```
index.html          Startseite
impressum.html      Impressum
datenschutz.html    Datenschutzerklärung
404.html            Fehlerseite (GitHub Pages zeigt sie automatisch an)
robots.txt          Hinweise für Suchmaschinen
sitemap.xml         Seitenübersicht für Google
.nojekyll           sorgt dafür, dass GitHub die Dateien unverändert ausliefert
assets/css/style.css   Design (Farben/Schriften oben in :root)
assets/js/main.js      Menü, Animationen
assets/img/social/     optionale Bilder für die Instagram-Ansicht (post-1.jpg … post-9.jpg)
assets/video/          optionales Video für die TikTok-Ansicht (sgs-video.mp4)
_altes-design/         Sicherung des vorherigen Designs (siehe unten)
assets/img/            Logo, Favicons, Vorschaubild – hier kommen auch die Fotos hin
assets/fonts/          Schriften (lokal, keine Verbindung zu Google)
```

## Bilder

`hero.jpg` (oben) und `inhaber.jpg` (Über mich) zeigen Oktay Sengülsen. Ein Foto einer Begutachtung vor Ort kann später einfach als `hero.jpg` (Querformat, ca. 1200 × 1044 px) ersetzt werden.

## Optionale Bilder

Einfach mit genau diesem Namen in `assets/img/` ablegen – die orangen
„Fehlt noch“-Hinweise verschwinden dann automatisch:

| Datei | Wofür | Format |
|---|---|---|
| `social/post-1.jpg` … `post-9.jpg` | optional: Bilder im Instagram-Handy (sonst Text-Kacheln) | quadratisch, ca. 600 × 600 px |
| `../video/sgs-video.mp4` | optional: Video im TikTok-Handy (sonst animierte Vorschau) | Hochformat 9:16, unter ca. 8 MB |

Tipp: Bilder vorher verkleinern (z. B. mit squoosh.app), am besten unter 300 KB.

## Schrift

Überschriften und Fließtext: **Inter** (`assets/fonts/inter-*.woff`, Lizenz SIL OFL), lokal geladen – keine Verbindung zu Google.

## Wow-Funktionen auf der Startseite

- **Laufband** unter dem Hero – Begriffe in `index.html` im Abschnitt „LAUFBAND“ ändern, Tempo über `--marquee-duration`.
- **0-€-Zähler & Erfahrung** – die Jahre werden automatisch ab `data-count-since="1998"` berechnet.
- **Schadensanalyse (Scan)** – Prüfpunkte im Abschnitt „SCHADENSANALYSE“; Position über `left`/`top` (in %) und `data-scan-x`, Scan-Dauer über `--cycle`.
- **Unfall-Check** – Fragen und Ergebnisse direkt im Abschnitt „UNFALL-CHECK“; `data-next` legt fest, wohin eine Antwort führt.
- **Intro** – kurzes Sechseck-Intro beim Betreten der Seite (nicht bei Klicks innerhalb der Website, nicht bei „Weniger Bewegung“). Kommt ohne Cookies oder Speicher aus.
- **Hero** – Überschrift baut sich Wort für Wort auf, Wabenmuster folgt der Maus, Live-Status („Jetzt erreichbar“) nach deutscher Zeit. Erreichbarkeit dafür in `main.js` bei `HOURS` (derzeit rund um die Uhr).
- **Leistungskarten** – 3D-Neigung mit Lichtpunkt (nur mit Maus). Die Buttons öffnen eine E-Mail mit passendem Betreff.
- **Instagram- & TikTok-Handy** – Abschnitt „INSTAGRAM & TIKTOK“. Bilder/Video siehe Tabelle oben; das Video startet stumm, sobald es sichtbar ist.
- **Ablauf-Zeitstrahl** – füllt sich beim Scrollen und lässt die Schritte aufleuchten.
- **Unfall – was tun?** und **Häufige Fragen** – Aufklapp-Elemente; die FAQ sind zusätzlich als strukturierte Daten für Google im `<head>` hinterlegt (bei Textänderungen beide Stellen anpassen).
- **Kontakt** – Live-Status, Knöpfe zum Kopieren von Nummer und E-Mail, Nach-oben-Knopf mit Fortschrittsring (Desktop).
- **Mobile Aktionsleiste** – erscheint nur auf dem Handy nach dem ersten Scrollen. Für WhatsApp die vorbereitete Zeile im Abschnitt „MOBILE AKTIONSLEISTE“ einkommentieren und die Nummer prüfen.

## Anfragen per E-Mail

Es gibt kein Formular. Alle Anfrage-Buttons öffnen das E-Mail-Programm des Besuchers
mit der Adresse **info@sgs-gutachter.de**, einem passenden Betreff und der Anrede
„Guten Tag Herr Sengülsen,“. Es werden keine Daten auf der Website gespeichert.

## Veröffentlichen mit GitHub Pages

1. Auf github.com ein neues Repository anlegen (kostenlos = öffentlich).
2. Alle Dateien dieses Ordners hochladen (inkl. `.nojekyll`).
3. Repository → **Settings → Pages** → Source: „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
4. Eigene Domain: unter **Custom domain** `www.sgs-gutachter-koblenz.de` eintragen und
   „Enforce HTTPS“ aktivieren. GitHub legt dabei eine Datei `CNAME` an.
5. Beim Domain-Anbieter die DNS-Einträge setzen:
   - `www` → CNAME auf `<dein-github-name>.github.io`
   - Hauptdomain (ohne www) → A-Einträge auf
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`

Hinweis: Die 404-Seite nutzt Pfade ab Domain-Wurzel (`/assets/...`). Sie wird daher
erst mit eigener Domain korrekt dargestellt, nicht unter `<name>.github.io/<repo>/`.

## Altes Design (`_altes-design/`)

Der Ordner enthält den vorherigen Stand der Website als Sicherung. Er ist unabhängig
lauffähig (`_altes-design/index.html` öffnen). **Nicht mit hochladen** – sonst ist der
Inhalt doppelt im Netz, was Google nicht mag. Zum Zurückwechseln einfach die Dateien
aus dem Ordner wieder ins Hauptverzeichnis kopieren.

## Lokal ansehen

In VS Code die Erweiterung „Live Server“ installieren, `index.html` öffnen und
unten rechts auf „Go Live“ klicken.

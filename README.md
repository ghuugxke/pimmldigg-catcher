# Pimmldigg Catcher

Ein eigenständiges HTML5-Jump'n'Run für Desktop- und Mobilbrowser. Das Spiel verwendet Canvas und Vanilla JavaScript, benötigt keine Engine, kein npm und keinen Build-Schritt.

## Lokal starten
Im Projektordner ausführen:

```bash
python -m http.server 8000
```

Dann `http://localhost:8000` öffnen.

## Auf GitHub Pages veröffentlichen
1. Ein neues GitHub-Repository erstellen, z. B. `pimmldigg-catcher`.
2. **Den gesamten Inhalt dieses Ordners** hochladen. `index.html` muss direkt im Repository-Hauptverzeichnis liegen.
3. Im Repository **Settings → Pages** öffnen.
4. Unter **Build and deployment** `Deploy from a branch` wählen.
5. Branch `main` und Ordner `/(root)` auswählen und speichern.
6. Die von GitHub Pages angezeigte HTTPS-Adresse öffnen.

Keine Installation und kein Build-Prozess erforderlich.

## Steuerung
- **Smartphone:** „Neigung aktivieren“ antippen und die Sensorfreigabe erteilen. Zum Lenken das Gerät links/rechts kippen.
- **Touch:** Links-/Rechts-Taste gedrückt halten.
- **Tastatur:** Pfeiltasten oder `A` / `D`.
- **Pause:** Schaltfläche oben rechts oder Browser-Tab wechseln.

iOS verlangt die Sensorfreigabe nach einer bewussten Benutzeraktion. Die Neigungssteuerung benötigt HTTPS (GitHub Pages) oder localhost. Touch und Tastatur bleiben als Fallback verfügbar.

## Projektstruktur
```text
.
├── index.html
├── style.css
├── game.js
├── manifest.webmanifest
├── favicon.svg
├── .nojekyll
├── pimmldigg-head.png
```

Der Bestwert wird lokal im Browser über `localStorage` gespeichert. Das freigestellte Charakterbild liegt im Projekt unter `assets/`.

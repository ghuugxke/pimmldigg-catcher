# Pimmldigg Catcher – Vier Welten

HTML5-Jump'n'Run für iPhone, Android und Desktop. Keine Installation, kein npm und kein Build-Schritt nötig.

## Lokale Vorschau
Im Ordner einen lokalen Webserver starten:

```bash
python -m http.server 8000
```

Dann `http://localhost:8000` öffnen.

## Veröffentlichung auf GitHub Pages
1. Alle Dateien aus diesem Ordner direkt ins Hauptverzeichnis des GitHub-Repositories hochladen.
2. **Settings → Pages** öffnen.
3. **Deploy from a branch** auswählen.
4. Branch `main`, Ordner `/(root)` auswählen und speichern.
5. Die von GitHub Pages angezeigte HTTPS-Adresse öffnen.

## Spiel
- Vor dem Start im Menü eine von vier Welten auswählen.
- Die Links-/Rechts-Tasten sind direkt oberhalb des Spielfelds sichtbar.
- Für Neigungssteuerung die Schaltfläche **NEIGUNG** antippen und die Sensorfreigabe bestätigen.
- Ton über die Taste **♪ Ton an/aus** oben schalten. Der Ton wird nach dem ersten Start-Klick freigegeben.
- Tastatur: Pfeiltasten oder `A` / `D`.
- Pause: Taste oben rechts oder Browser-Tab wechseln.

Die Neigungssteuerung benötigt HTTPS (GitHub Pages) oder localhost. Falls der Browser keinen Bewegungssensor liefert, funktionieren die Links-/Rechts-Tasten weiterhin.

## Welten
1. Neon-Nacht mit pinken Neon-Sammelobjekten.
2. Nyan-Galaxie mit Pixel-Regenbogenkatze und Sternen.
3. Schoko-Stadt am Tag mit Schokoladentafeln.
4. Palmenstrand mit tropischen Cocktail-Sammelobjekten.

## Dateien
Alle Dateien liegen absichtlich auf derselben Ebene im Hauptverzeichnis. Es gibt keine Unterordner.

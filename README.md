# Biggy Diggy – Arcade Jump

HTML5-Jump'n'Run für iPhone, Android und Desktop. Keine Installation, kein npm und kein Build-Schritt nötig.

## Was ist neu?
- Links-/Rechts-Tasten und Neigung sind **unter dem Spielfeld**.
- Das Layout nutzt die verfügbare Displayhöhe und ist auf Scrollfreiheit ausgelegt.
- Deine Nyan-Cat-Vorlage wird als Bildsprite in Welt 2 eingeblendet.
- Deine Schokoladentafel-Vorlage wird als Sammelobjekt in Welt 3 verwendet.
- Welt 1 hat ein kräftigeres, pinkes Cartoon-Sammelobjekt.
- Einstellungsmenü mit Sound-Schalter und Neigungs-Empfindlichkeit.
- FAQ mit Regeln, Tipps und einer sachlich fragwürdigen Erklärung, warum das Spiel so gut ist.
- Vier Welten, Soundeffekte und Musik bleiben enthalten.

## GitHub Pages aktualisieren
1. Alle Dateien aus diesem Ordner entpacken.
2. Im bestehenden GitHub-Repository **Add file → Upload files** öffnen.
3. Alle Dateien gesammelt hochladen und gleichnamige Dateien ersetzen.
4. **Commit changes** drücken.
5. Die GitHub-Pages-Seite vollständig neu laden.

Alle Dateien liegen auf derselben Ebene. Keine Unterordner.

## Steuerung
- Touch: Links-/Rechts-Tasten unter dem Spielfeld gedrückt halten.
- Neigung: NEIGUNG AKTIVIEREN antippen und Sensorfreigabe erteilen.
- Ton: Taste oben rechts.
- Einstellungen: Zahnrad oben rechts, inklusive Neigungsempfindlichkeit.
- FAQ: Fragezeichen oben rechts.
- Tastatur: Pfeiltasten oder A/D.

Die Neigungssteuerung benötigt HTTPS oder localhost. Touch funktioniert immer als Alternative. Der Bestwert wird lokal im Browser gespeichert.


## Neu in diesem Patch
- Neigungssteuerung ist an- und ausschaltbar.
- Sprache Deutsch/English in den Einstellungen; Auswahl bleibt gespeichert.
- Welt 1: animierte Polarlichter über dunklem Sternenhimmel.
- Welt 2: Milchstraßenband, Spiralgalaxie, Planeten und Nyan Cat; neonfarbene Plattformen.
- Weichere, wärmere Sine-Sounds und weniger harte Pieptöne.
- Jedes Sammelobjekt bringt exakt 50 Bonuspunkte.
- Service-Worker-Cache wurde auf v2 angehoben, damit der neue Patch sauber installiert wird.


## Patch 5 – Language, atmosphere, controls and scoring
- Tilt control can be switched on and off using the same button.
- UI language can be selected as Deutsch or English in Settings and is remembered locally.
- Night world now has animated aurora ribbons and a darker star field.
- Galaxy world now includes a Milky Way ribbon, a spiral galaxy, planets and the Nyan Cat sprite.
- Galaxy platforms use brighter neon gradients.
- Sound effects and background music use softer sine tones, gentler attacks and lower volume.
- Each collectible adds exactly 50 bonus points.
- Service worker cache generation is now `pimmldigg-runtime-v4`.

Upload the updated project files to the existing GitHub Pages repository. Keep the current repository URL and manifest ID so the installed home-screen icon continues to point to the same web app.


## Patch 6 – Galaxy fly-bys and reliable tilt toggle
- Three Nyan Cats now pass through the galaxy at different sizes and heights.
- Galaxy visuals have a richer Milky Way dust band, more stars and the existing planets/spiral galaxy.
- World-selection previews now show a night sky and a galaxy instead of a generic rainbow.
- Tilt can be switched on and off from both the play control and Settings; the button state is synchronized.
- Audio uses a softer layered tone and a less repetitive, playful melody.
- English mode now also translates the footer and the canvas accessibility label.
- Collectibles remain fixed at **50 bonus points each**.
- Service-worker cache generation is now `pimmldigg-runtime-v4`.


## Patch 7 – Silent-mode audio and better tilt calibration
- On supported iPhones/Safari versions, game sound requests the `playback` Audio Session so Web Audio is not treated as silent-mode ambient sound.
- Tilt can be disabled or a pending sensor-permission request canceled at any time using either toggle.
- The initial tilt center no longer learns a strongly slanted phone position as neutral.
- The center gently re-syncs only when the phone is close to upright and remains there; a held slant is not adopted.
- Added a manual **Set Center / Mitte setzen** control in Settings for deliberate recalibration.
- Collectibles still award exactly **50 bonus points**.
- Service-worker cache generation is now `pimmldigg-runtime-v5`.


## Patch 8 – iPhone controls, new main menu and soundtrack
- Added a dedicated title screen with **Start Game**, Settings and How to Play, followed by the separate world selector.
- Menu panels, labels and world cards are larger and easier to use on an iPhone.
- iOS text selection and the long-press context menu are disabled inside the game UI.
- Direction controls now use pointer capture plus global pointer-up/cancel handling. Press states are cleared on release, app blur, page hide and visibility changes; no `pointerleave` dependency remains.
- Replaced the previous synthesized note loop with an original, warm, playful 108 BPM arcade soundtrack (C major) with plucked melody, soft bass and restrained percussion.
- Jump, spring, collect, start and game-over sounds now share the soundtrack's musical key and use softer rounded envelopes.
- Reworked the World 1 collectible into a clearer glossy cartoon mascot.
- Service-worker cache generation is now `pimmldigg-runtime-v6`; the new soundtrack is precached.


## Patch 9 – Audio mix controls and phone fit
- Replaced the previous melody with an original 112 BPM modern arcade / synth-funk loop: restrained rhythm, warm bass, soft chord bed and sparse accents; no constant high-pitched tune.
- Added separate **Music Volume** and **Effects Volume** sliders in Settings. Both values are saved on the device and apply immediately. Default levels are 20% music and 45% effects.
- The top sound switch remains the master on/off control.
- Added viewport zoom restrictions (pinch, double-tap and Ctrl+wheel fallbacks) for the game UI.
- Tightened safe-area handling and responsive sizing so the game remains centered and fitted to the available phone display in portrait and landscape.
- Service-worker cache generation is now `pimmldigg-runtime-v7`.


## Patch 10 – Biggy Diggy scoring, branding and chiptune
- Scoring now follows vertical progress: the highest altitude reached awards height points (1 point per 4 px climbed).
- The height score and collectible bonus are tracked separately. Each collectible adds exactly 50 points on top of the altitude score.
- Collectibles now spawn occasionally, with a minimum vertical separation of about 260 px, instead of appearing on most platforms.
- Replaced the previous soundtrack with an original, upbeat 132 BPM 8-bit arcade/chiptune composition in G major. It uses a fresh melody, arpeggios, bass and restrained retro percussion; it does not copy the Nyan Cat tune.
- Jump, spring, collect, start and game-over effects were retuned to the same G-major sound palette.
- Changed the visible app/game name to **Biggy Diggy** and the favicon initials to **BD**.
- Added `v1.0.0 · © 2026 Biggy Diggy` to the in-game footer.
- Updated PWA name and short name, while deliberately preserving the existing manifest `id`, `start_url` and `scope` so the installed Home Screen app keeps its identity.
- Service-worker cache generation is now `pimmldigg-runtime-v8`.

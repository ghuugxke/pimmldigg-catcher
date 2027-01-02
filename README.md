# Biggy Diggy – Arcade Jump

HTML5-Jump'n'Run für iPhone, Android und Desktop. Keine Installation, kein npm und kein Build-Schritt nötig.

## Patch 2.3.0 – Neon Arcade
- Animierter Titel mit eigener Wortmarke, Blüten und einer einzelnen Biggy-Figur.
- Sechs illustrierte Welten mit bewegten Karten und Kamerafahrt im Spiel.
- Kontrastreichere Plattformen, grüne Sprungfelder und farbige Anzeigen.
- Lokale WebP-Grafiken im Offline-Cache `pimmldigg-runtime-v24`. Speicherformat unverändert.

## Patch 2.2.0 – Neue Weltbilder und überarbeitete Startseite
- Welt 1–4 erhalten hochauflösende, thematisch passende Hochformat-Hintergründe statt der bisherigen flachen SVG-Szenen.
- Welt 1: nächtliche Skyline mit Kirschblüten; Welt 2: NASA-Aufnahme der Bubble-Nebula; Welt 3: Kakaobaum und Kakaoschoten; Welt 4: tropischer Strand mit Palmen.
- Die Startseite behält ihr Galaxy-Konzept, setzt aber stärker auf Türkis, Cyan, Koralle und Gold statt auf ein fast ausschließlich violettes Farbschema.
- Die Wortmarke verwendet eine klare, unverzierte Schrift ohne zusätzliche Textkonturen.
- Externe Bildquellen werden beim Installieren optional vorab gecacht; bei CDN-Ausfall bleiben lokale Hintergrund-Fallbacks erhalten.
- Service-Worker-Cache: `pimmldigg-runtime-v23`.

## Was ist neu?
- Links-/Rechts-Tasten und Neigung sind **unter dem Spielfeld**.
- Das Layout nutzt die verfügbare Displayhöhe und ist auf Scrollfreiheit ausgelegt.
- Deine Nyan-Cat-Vorlage wird als Bildsprite in Welt 2 eingeblendet.
- Deine Schokoladentafel-Vorlage wird als Sammelobjekt in Welt 3 verwendet.
- Welt 1 hat ein kräftigeres, pinkes Cartoon-Sammelobjekt.
- Einstellungsmenü mit Sound-Schalter und Neigungs-Empfindlichkeit.
- FAQ mit Regeln, Tipps und einer sachlich fragwürdigen Erklärung, warum das Spiel so gut ist.
- Sechs Welten, Soundeffekte und Musik bleiben enthalten.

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


## Patch 11 – Online rooms, guest character and brighter arcade look
- Added a two-player online room flow: **Create Room** generates an 8-character join code; a second player enters that code to join. The host chooses the game world and starts the round.
- Player movement, altitude, score and character are shared over a PeerJS/WebRTC data connection. The other player appears as a ghost character and their score is shown in the room status.
- The second, photo-based character is only selectable in the online lobby. Solo mode continues to use the original Biggy character.
- Added the cropped transparent guest sprite as `guest-character.png`.
- The first online implementation uses PeerJS 1.5.5 and its default PeerServer Cloud for signaling. Actual gameplay data is sent peer-to-peer through WebRTC; users do not need to configure a separate room server. PeerServer Cloud is shared, so this is intended for casual two-player sessions/testing, not a high-traffic public service. Some restrictive NAT/router combinations may still need a TURN relay.
- Added stronger cyan/violet/pink/gold light details while retaining the dark neon-night look.
- Replaced the soundtrack with a new original, upbeat 148 BPM chiptune-pop loop. The melody and arrangement are original and do not copy Nyan Cat's tune.
- Service-worker cache generation is now `pimmldigg-runtime-v9`; `guest-character.png` is precached.
- PeerJS client version 1.5.5 is loaded from jsDelivr. PeerJS is MIT-licensed; see https://peerjs.com and https://github.com/peers/peerjs.


## Multiplayer integration notes (Patch 11.1)
- The online button is a first-screen action, directly below **Start Game**, not hidden in Settings.
- The button opens a dedicated lobby with player name, online-only avatar selection, host room creation, code entry, and the room code to share.
- PeerJS uses the free shared signaling service by default. After signaling, game state goes directly between the two browsers using WebRTC. TURN may be needed on restrictive networks.
- Host starts the round and selects the world. The same seed is sent to the guest to keep generated platform layouts aligned. Both clients send player position, altitude, score and character to the other client.
- This is an initial two-player race/ghost implementation; game physics and scoring are computed independently on each device. It is not authoritative server-side anti-cheat multiplayer.

- The lobby button remains a first-screen action and is not placed inside Settings.


## Release 1.1.0
- Online two-player mode is exposed directly on the title screen as a prominent button below Start Game.
- The lobby supports host room creation, an eight-character code, joining, a two-player limit, online-only character selection and host-controlled start.


## Patch 12 – World 4 spring platform colors
- In World 4 (Palm Beach), normal platforms remain sandy yellow/brown.
- High-bounce spring platforms are now bright emerald green with a mint top edge, vivid green glow and a more visible spring coil.
- The other worlds keep their existing platform palettes.
- Service-worker cache generation is now `pimmldigg-runtime-v11`.


## Release 1.2.0 – brighter arcade and new chiptune
- New original 144 BPM upbeat 8-bit/chiptune-pop loop (about 26.7 seconds) with a fresh melody, bell-like arpeggios, bouncy bass and restrained percussion. It captures the playful, high-energy feel of classic arcade music without reusing the Nyan Cat melody.
- Added clearer cyan, violet and pink lighting to the title menu, world cards and online button.
- Visible title-screen version updated to 1.2.0.
- Service-worker cache generation is now `pimmldigg-runtime-v12`.


## Patch 14 – smoother online play and fixed join-code typing
- Fixed the keyboard focus bug: the global `A`/`D` movement handler no longer calls `preventDefault()` while an input, textarea, select or editable control has focus. The join-code field can now accept `A` and all other valid letters.
- Join-code input explicitly uses a text keyboard, uppercases input, strips unsupported characters and still accepts the displayed 4-4 hyphenated code.
- Fixed a second source of map mismatch: the initial platform vertical gaps now use the same seeded random generator as the remaining platforms. Host and guest therefore begin from the same generated layout for a shared seed.
- Position snapshots are sent every 50 ms (20 Hz) over a best-effort PeerJS DataChannel (`reliable:false`) instead of a reliable ordered channel that can queue stale movement messages.
- Added a small client-side snapshot buffer and render-time interpolation, with short capped extrapolation during brief packet gaps. Horizontal wrap-around is interpolated in the correct direction.
- Dropped outdated snapshots by sequence number and skip sending when the WebRTC/PeerJS send buffer is already busy.
- Position updates no longer update lobby DOM elements on every packet.
- This reduces visual stutter and stale-position jumps, but cannot eliminate delay caused by weak Wi-Fi/mobile reception or long-distance latency.
- Service-worker cache generation is now `pimmldigg-runtime-v13`; visible app version is `1.3.0`.


## Release 1.3.0 – online movement smoothing
- A/D controls now ignore editable text fields, fixing the missing `A` and `D` characters in the join-code input.
- The room code can be typed or pasted with or without its hyphen. The field uppercases letters and accepts A–Z and 0–9.
- Multiplayer position updates now use an unreliable real-time data channel. Stale movement packets are skipped instead of being queued behind old packets.
- Position snapshots run at 20 Hz and are interpolated between received samples with a short capped extrapolation for small packet gaps.
- Snapshot sequence numbers reject out-of-order updates. The send queue is checked before sending.
- The initial platform spacing now uses the same seeded random generator on host and guest, so the first part of the shared world is consistent.
- The guest repeats the tiny connection greeting if a best-effort packet is lost.
- Service-worker cache generation: `pimmldigg-runtime-v13`.


## Patch 15 – clearer online lobby and round rematches
- Rebuilt the lobby into two distinct cards: **Create a room** (the room code and copy action appear inside this same card) and **Join with a code**. The guest has a dedicated connected/waiting panel.
- The connection status is now a larger, high-contrast banner at the bottom, so “waiting”, “connected”, “round finished” and errors are harder to miss.
- Host-created room codes remain valid for a full **120 seconds** while waiting for the first player. The join attempt also gets a 120-second timeout rather than the previous 12-second one. Once someone connects, the host room stays open until explicitly left.
- Online game-over no longer routes the player to the solo world selector. It returns to the same online lobby and keeps the Peer connection and partner.
- A player who loses is marked as finished; their avatar is hidden for the rest of that round, while the local player's character identity stays unchanged.
- The host can start the next round only after both players have finished the current round. The guest waits in the same room and starts automatically when the host sends the next round.
- Round start/finish control messages are repeated briefly over the best-effort channel to reduce the chance of a lost control packet.
- Service-worker cache generation is now `pimmldigg-runtime-v14`; visible app version is `1.4.0`.


## Patch 15.1 – online lobby refinements
- Clarified the two separate lobby paths and nested the host's generated room code directly under **Create a room**. The guest code field and join action remain in their own card.
- The guest now gets a dedicated connected/waiting panel; the bottom room status is larger and high-contrast.
- A host code remains valid for 120 seconds while waiting for the first player; a join attempt may also wait for 120 seconds. Once connected, the room remains available until someone explicitly leaves.
- Online game-over returns directly to the online lobby without closing the PeerJS connection. The host can start the next round after both clients have finished.
- A finished opponent's sprite is hidden without changing the local player's chosen avatar. The finished state is preserved if profile information arrives after the round ends.
- The previous 12-second join timeout is removed.
- Service-worker cache generation: `pimmldigg-runtime-v15`; visible version: `1.5.0`.


## Patch 16 – online elimination transition and invite-code cleanup
- Once a room is connected, the host's generated invite code and copy control are hidden. The same connected room remains active for rematches; no code is needed to return to it.
- When a player loses in an online round, they first see a dedicated **You are out / Du bist ausgeschieden** transition panel with their score and a clear message that they are returning to the shared lobby.
- After 2.6 seconds, the eliminated player returns to the same online lobby and waits there for the other player to finish.
- The player who is still alive gets a visible on-screen notice that their opponent has been eliminated. They can continue their round.
- When both players have finished, the host can start the next round in the same room as before.
- Version: 1.6.0; service-worker cache: `pimmldigg-runtime-v16`.

- Release 1.6.0 adds a short elimination transition before the persistent online lobby and hides the invitation code after the first successful connection.


## Patch 17 – Pierogi-Paradies, Bober-Land and seamless music
- Added World 5 **Pierogi-Paradies**, a warm late-afternoon Polish old-town setting with pastel facades, tiled roofs, generic church spires, Polish bunting, street lamps and a golden sunset.
- Added World 6 **Bober-Land** (the exact requested spelling), a forest river with a timber beaver dam, lodge, reeds, ripples and fireflies.
- Added two original, watermark-free vector collectibles: a friendly pierogi mascot with a Polish flag and a cute beaver with a broad flat tail and buck teeth. Each still awards exactly 50 bonus points.
- Added world-specific platform palettes and visual details for both new worlds. Spring platforms remain clearly bright green/mint.
- Replaced the previous track with an original warm, playful 126 BPM game melody using rounded plucked-string/kalimba tones, gentle bass, light woodblock and restrained percussion. The track is approximately 61 seconds and is designed to loop seamlessly.
- Background music now uses a looping Web Audio buffer instead of depending on HTMLAudio's repeat boundary, avoiding the short media-loop cut on supported browsers. The HTML audio player remains as a compatibility fallback.
- Added a dedicated cartoon falling/crash sound effect and softened jump/collect sounds. Music/effect sliders remain separate.
- Service-worker cache generation is now `pimmldigg-runtime-v17`; visible app version is `1.7.0`.
- The user-provided 123RF beaver photo was not altered to remove its watermark; an original vector beaver sprite is used instead. The signed pierogi reference is also replaced by original artwork.

- App version 1.7.0 adds two new stages and original vector collectibles. Both new SVGs are included in the offline app shell.


## Patch 18 – character art, world 6 scenery, menus and one-tap updates
- Replaced the old cookie-like Pierogi token with the user's preferred glossy mascot artwork from the supplied transparent PNG. The sprite is cropped and scaled for the game canvas.
- Replaced the previous rough Beaver token with a new warm, detailed cartoon beaver mascot featuring the recognizable broad paddle tail and buck teeth. The checkerboard background from the generated art was removed using edge-connected background segmentation; the source image with stock watermark was not used.
- Biggy now appears as a full-body jumping arcade character. The original, unaltered face cutout is composited onto a newly drawn jacket/body/legs/sneakers sprite.
- Rebuilt Bober-Land scenery with layered forest silhouettes, a timber lodge on the bank, a wide triangular interlocked-log dam, multiple animated spillways, falling water, whitewater foam, river reflections, moving ripples, rocks, reeds, cattails, lily pads and fireflies.
- Brightened the main menu with a full-body Biggy, more cyan/teal/gold counter-colours and a more abstract glowing galaxy scene.
- Expanded the six-world selector cards with larger artwork areas, clearer labels, distinct world accent colours and improved spacing.
- Added a fixed top update banner. A new service worker downloads and caches the update in the background but waits for the player's tap. **Jetzt aktualisieren** sends `SKIP_WAITING`; after the new worker takes control, the page reloads itself once. No manual app close/reopen is required.
- The previous automatic `skipWaiting()` during installation was removed so the update prompt can actually appear.
- App version: `1.8.0`; service-worker cache: `pimmldigg-runtime-v18`.


## Patch 19 – arcade redesign, bigger hero and rebuilt Bober-Land
- Main menu redesign now uses a real vivid cosmic backdrop (purple/blue nebula, cyan orbit lines, bright planets, portal and crystal islands). Biggy is centered as the only human character on the title screen; the towel character is not shown there.
- The main logo now uses a high-contrast ice-blue/white treatment for “Biggy” and a brighter pink-to-violet treatment for “Diggy”, with a yellow crown accent so the final word remains readable against the glow.
- Added the Pierogi and Bober collectible mascots as small sidekicks in the title scene, not the second player avatar.
- The title scene, buttons, panels and world cards use stronger cyan, electric-blue, gold and pink accents for a more colorful arcade identity.
- World selector cards have larger art windows, improved spacing and stronger per-world accent colors, while retaining a two-column mobile grid.
- Biggy and the remote player are now drawn at 132px canvas height (up from 92px), so the playable avatar is visibly larger than the collectible sprites.
- Rebuilt Bober-Land into a narrow, winding woodland creek with forest ridges, sun shafts, a cabin on the riverbank, a small branch-and-root beaver dam woven across the stream, one main animated spillway, foamy water, ripples, floating leaves, reeds, ferns, rocks and fireflies. The previous broad stack of horizontal logs has been removed.
- Added `biggy-space-scene.webp` to the PWA precache.
- App version: `1.9.0`; service-worker cache: `pimmldigg-runtime-v19`.


## Release 1.9.0 final checks
- Added a brighter, more cinematic title-scene background and two collectible mascots around the Biggy-only hero.
- The title logo uses high-contrast white/ice-blue and vivid pink/violet text fills with a yellow crown accent.
- Bober-Land is now a narrow winding creek with a bank-side cabin, woven branch dam, single spillway and animated river details.
- Biggy is rendered at 132 canvas pixels high, visibly larger than the new collectible sprites.
- Mobile browser automation was blocked by the execution environment; only static syntax, DOM-reference, cache-asset and CSS parsing checks could be completed here.


## Patch 20 – visual overhaul from the latest reference images
- The title page no longer shows Pierogi or Beaver as decorative sidekicks. The main character remains Biggy, built around the original face cutout; only the body artwork is stylized.
- The six worlds now have individual 2x portrait background artworks plus matching selector thumbnails:
  1. Neon-Nacht: neon skyline, aurora, moon, cyan/pink city lights.
  2. Nyan-Galaxie: deep space, nebulae, multiple planets, glowing rings and stars.
  3. Schoko-Dschungel: lush jungle, cacao pods, central chocolate waterfall and cocoa pool.
  4. Palmenstrand: tropical sunset, palms, turquoise surf and beach huts.
  5. Pierogi-Paradies: warm Polish old-town square, church tower, flags, street lamps, flowers and reflective cobbles.
  6. Bober-Land: green forest creek, narrow stream, bank-side cabin, woven branch dam and waterfall.
- The game draws each high-resolution portrait background behind its real, dynamic platforms, player and collectible. The Nyan cats and water/glint effects remain animated overlays.
- World 3 is now explicitly titled “Schoko-Dschungel” / “Choco Jungle”.
- The world picker is now six horizontal art cards with a per-world “Bestwert” column. Each world record is stored separately in localStorage and updates when a new high score is achieved in that world.
- Pierogi and Bober sprites are cut from the user's supplied fourth reference image, upscaled without distortion, and displayed with `contain` sizing that preserves their native aspect ratios.
- Biggy’s full-body sprite remains composed around the original, unchanged face and is now displayed larger in gameplay to match the supplied chibi character reference.
- The update notice is now a modal-style neon arcade card with feature highlights, a clear Download Update button and Later button; the established wait-for-tap / activate / reload service-worker flow is preserved.
- App version: `2.0.0`; service-worker cache: `pimmldigg-runtime-v20`.

- The final Bober-Land background uses a newly generated high-resolution woodland river scene with a wide natural beaver dam, spillway waterfall, mossy banks, cabin, and forest canopy; the in-game water highlights remain animated.

- World 6 now uses a cinematic 1000×1760 forest-stream scene with a natural interwoven beaver dam and waterfall, plus live water-glint overlays.

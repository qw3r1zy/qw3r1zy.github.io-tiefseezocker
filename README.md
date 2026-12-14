# Tiefsee-Zocker – Einzeldatei-Spielversion

## Projektdateien

- `index.html` ist der Projekteinstieg und leitet zur Spielversion weiter.
- `Tiefseezocker_Einzeldatei.html` enthält die gebündelten 16 Routen samt Spielprogrammierung.
- `tz-island-world.js` ist der benötigte Helfer für Insel, Wasser, Kollisionen und Chipplatzierung.
- `insel_pazifikgruppe.glb` ist das Vulkaninselmodell.
- Alle vorhandenen `.glb`-Modelle bleiben als separate Dateien im Projekt erhalten; sie werden nicht in die HTML eingebettet.

Die einzelnen alten Welt-/Arena-HTML-Dateien, das alte ZIP-Archiv und nicht mehr benötigte separate Skripte wurden aus diesem Branch entfernt. Der Inhalt von `tz-diver.js` und `tz-storage.js` steckt bereits im Spiel-Bundle; `tz-addon.js` wird von dieser Einzeldatei-Version nicht benötigt.

## Starten

Für die Insel müssen `tz-island-world.js` und `insel_pazifikgruppe.glb` neben der Spiel-HTML liegen. Die Seite lädt Three.js, den GLTF-Loader und PeerJS über öffentliche CDNs und benötigt Internetzugang. Öffne sie wegen GLB-Modellen und Browser-Speicher am besten über HTTP statt mit `file://`.

Im Projektordner kannst du zum Beispiel starten mit:

```bash
python3 -m http.server 8000
```

Rufe anschließend `http://localhost:8000/` oder direkt `http://localhost:8000/Tiefseezocker_Einzeldatei.html` auf. Der Standardstart erfolgt auf Welt 1 der Vulkaninsel. Die Arena bleibt an die bestehende Freischaltung gebunden; nach Freischaltung führt `?page=arena` in den Arena-Hub.

## Inselwelt und Steuerung

Die Inselgruppe ist im Spielmaßstab 0,60 angelegt. Casino, Schatzsuche, Angeln und beide Minispiele haben getrennte Inselanker. Die Wasserfläche reicht ungefähr bis ±58 Einheiten; der feste Meeresboden liegt bei −80. Chips erscheinen unter der Wasseroberfläche und sind innerhalb der ausbaubaren Tauchtiefe erreichbar. Luft und Tauchtiefe bleiben Teil des Spiels.

Auf dem Handy: links mit dem Joystick bewegen, rechts die Kamera drehen, mit ⬆/⬇ auftauchen oder abtauchen. Am Computer: WASD/Pfeiltasten bewegen, Maus ziehen dreht die Kamera, Leertaste taucht auf und Shift taucht ab.

## Branch-Umfang

Diese bereinigte Fassung wird ausschließlich auf dem bestehenden Feature-Branch gepflegt. `main` und die Live-Seite werden durch diese Änderung nicht verändert; es wird nichts veröffentlicht.

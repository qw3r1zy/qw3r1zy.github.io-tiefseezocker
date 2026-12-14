# Tiefsee-Zocker – Einzeldatei-Spielversion

## Starten

Die gebündelte Spielversion ist **`Tiefseezocker_Einzeldatei.html`**. Sie enthält Arena, Welten und Sonderseiten; die älteren `index*.html`-Dateien werden zum Spielen dieser Fassung nicht benötigt.

Für die Vulkaninsel müssen diese beiden Dateien im selben Ordner wie die HTML-Datei liegen:

- `tz-island-world.js` – Insel-, Kollisions-, Wasser- und Chipplatzierungs-Helper
- `insel_pazifikgruppe.glb` – Vulkaninselgruppe

Weitere vorhandene GLB-Modelle bleiben ebenfalls separat und liefern je nach Seite optionale Figuren-/Ausrüstungs- und Fruchtmodelle, unter anderem `taucher_skin_standard.glb`, `futuristisches_visor_gadget.glb`, `ruffy_strohhut.glb`, `gum_gum_frucht.glb`, `mera_mera_no_mi_feuerfrucht.glb` und `scifi_kugelroboter.glb`. Sie sind nicht in die HTML-Datei eingebettet. Der Speicher- und Taucher-Code wird dagegen bereits in die gebündelte HTML-Datei eingebettet. `tz-addon.js` ist für diese Einzeldatei-Version nicht erforderlich.

Die Seite lädt Three.js, den GLTF-Loader und PeerJS von öffentlichen CDNs und benötigt dafür Internetzugang. Für GLB-Modelle und Browserspeicher die Datei am besten über HTTP statt mit `file://` öffnen. Im Projektordner zum Beispiel:

```bash
python3 -m http.server 8000
```

Danach `http://localhost:8000/Tiefseezocker_Einzeldatei.html` im Browser aufrufen. Der Standardstart ist Welt 1 auf der Vulkaninsel. Die Arena bleibt wie im bestehenden Spiel an die vorhandene Freischaltung gebunden; ist sie freigeschaltet, führt `http://localhost:8000/Tiefseezocker_Einzeldatei.html?page=arena` in den Arena-Hub.

## Inselwelt und Tauchen

Die Inselgruppe ist im Spielmaßstab 0,60 angelegt. Casino, Schatzsuche, Angeln und beide Minispiele haben getrennte Inselanker. Die größere Wasserfläche reicht bis ungefähr ±58 Einheiten; der feste Meeresboden liegt bei −80. Chips erscheinen im Meer unterhalb der Wasseroberfläche. Zum Sammeln muss der Spieler abtauchen; begrenzte Luft und die ausbaubare Tauchtiefe bleiben Teil des Spiels.

Auf dem Handy: links den Joystick bewegen, rechts die Kamera drehen, mit ⬆/⬇ auftauchen oder abtauchen. Am Computer: WASD/Pfeiltasten bewegen, Maus ziehen dreht die Kamera, Leertaste taucht auf und Shift taucht ab.

## Umfang

Diese Änderung betrifft die gebündelte HTML-Spielversion, den benötigten Insel-Helper und diese Start-Hilfe. Die eigenständigen alten Welt-/Arena-HTML-Quellen und `main` werden dadurch nicht aktualisiert. Diese Fassung wurde für den Feature-Branch vorbereitet und ist nicht veröffentlicht.

# Tiefsee-Zocker – Pazifik-Inselgruppe

## Benutzung

Alle HTML-Dateien, `tz-storage.js`, `tz-diver.js` und die benötigten GLB-Dateien müssen gemeinsam im selben Ordner liegen. Nicht nur eine einzelne HTML-Datei herauskopieren: Die Seiten laden den gemeinsamen Speicherhelfer und den Taucherhelfer relativ aus demselben Ordner.

Zum lokalen Testen im Ordner dieser Dateien einen HTTP-Server starten, zum Beispiel:

```bash
python3 -m http.server 8000
```

Dann im Browser `http://localhost:8000/` öffnen. Die Startseite führt zur Arena auf der Vulkaninsel; alternativ kannst du `http://localhost:8000/indexarena.html` direkt öffnen. Ein HTTP-Server ist für GLB-Modelle und Browser-Speicher zuverlässiger als das Öffnen über `file://`.

## Änderungen in dieser Fassung

- Gemeinsame defensive Lade-/Speicherfunktionen in `tz-storage.js`; HTML-Seiten rufen sie für den vorhandenen Spielstand `tz1` auf.
- Vor dem ersten erfolgreichen Speichern pro Seite wird der vorherige Spielstand unter `tz1_backup` als letzte Sicherung aufbewahrt. Bei beschädigtem JSON bleibt der ursprüngliche Inhalt zunächst bestehen; Speicher- und Skript-Ladefehler erhalten eine sichtbare Meldung. Eine Schaltfläche zum Wiederherstellen ist nicht enthalten; bei Bedarf kann der vorherige Stand manuell aus `tz1_backup` nach `tz1` kopiert werden.
- Die Intervall-Manipulation über einen Worker wurde entfernt. Der Browser verwendet wieder native Timer, die in Hintergrund-Tabs gedrosselt werden. Das kann die Aktualisierung während ein Tab im Hintergrund liegt verändern; normales Offline-Einkommen, sofern von der jeweiligen Seite berechnet, bleibt Aufgabe der Spielseite.
- Die Taucher-GLB `taucher_skin_standard.glb` und die übrigen vorhandenen GLB-Modelle bleiben im Repository erhalten. Die Spielseiten können je nach geladenem Avatar zusätzlich prozedurale Fallbacks verwenden.
- Welt-/Bereichstitel wurden eindeutiger gesetzt, HTML-Seiten ohne Beschreibung erhielten eine Meta-Beschreibung, und die Sperre gegen Vergrößern im mobilen Viewport wurde entfernt.
- Skin 0 verwendet nun auf Arena, Welt 1–7 und in der Garderobe den prozeduralen Trailer-Taucher mit Laufzyklus; alternative Skins bleiben erhalten.
- `indexarena.html` lädt `insel_pazifikgruppe.glb` und startet auf der Vulkan-Hauptinsel. Der Insel-Hub ist ab Spielstart offen. Insel 2 hat das Casino, Insel 3 die Schatzsuche, Insel 4 das Angeln und Inseln 5–6 die beiden Minispiele. Handelshalle und Ankleidezimmer liegen auf Inseln 7 und 9. Das Schlüsselportal bleibt unter Wasser. Die Kampfzonen bleiben wie bisher freischaltungspflichtig.
- Die Tauch-, Sauerstoff- und Chiplogik bleibt erhalten. Wasserzonen werden anhand der Inselumrisse zwischen den Inseln erkannt; Chips werden außerhalb dieser Landbereiche im Wasser platziert. Die Ozeanoberfläche verschwindet beim Abtauchen. Bei einem Ladefehler bleibt das bisherige Tauchbecken als Rückfall verfügbar.

## Geprüft

- Die vier Inline-Skripte der Arena und die gemeinsamen Helfer bestehen den JavaScript-Syntaxcheck.
- Chromium-Smoke-Test mit frischem Spielstand ohne Arena-Freischaltung: `index.html` führt zur Arena. Der Start erfolgt in Zone 0 bei `x = -2,8` und `z = 0`; die Insel-GLB wird geladen und antwortet mit HTTP 200.
- Alle fünf Aktivitätszugänge wurden an ihren Inselpositionen sichtbar. Ein Eintritt in eine Kampfzone blieb ohne Freischaltung gesperrt. Während des Tests wurden keine Laufzeit- oder Ressourcenfehler erfasst; kein Minispiel wurde gestartet.

## Bewusste Grenzen

Das ist ein konservativer Stabilitätsdurchgang, kein vollständiger Umbau des Spiels. Die wiederholte Spiellogik der Weltseiten ist weiterhin überwiegend inline und nicht in ein Konfigurations-/Modulsystem refaktoriert. `localStorage` bleibt geräte- und browsergebunden; es gibt keine Cloud-Synchronisierung. Gleichzeitiges Spielen desselben Spielstands in mehreren Tabs ist weiterhin nicht als konfliktfreier Mehrspieler-Speicher abgesichert. Die GLB-Modelle wurden nicht verkleinert oder visuell verändert. Vor einer Veröffentlichung sollte außerdem ein vollständiger manueller Spieltest mit normalen Spielständen durchgeführt werden.

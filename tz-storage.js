/* Shared, defensive persistence and dependency diagnostics for Tiefsee-Zocker. */
(function (global) {
"use strict";
var SAVE_KEY = "tz1";
var BACKUP_KEY = "tz1_backup";
var warned = false;
var backupWrittenThisPage = false;
function readRaw(key) {
try { return global.localStorage.getItem(key); }
catch (error) { return null; }
}
function parseObject(raw) {
if (!raw) return {};
try {
var value = JSON.parse(raw);
return value && typeof value === "object" && !Array.isArray(value) ? value : {};
} catch (error) { return {}; }
}
function showNotice(message) {
if (warned) return;
warned = true;
function insert() {
if (!document.body || document.getElementById("tz-runtime-notice")) return;
var box = document.createElement("div");
box.id = "tz-runtime-notice";
box.setAttribute("role", "alert");
box.setAttribute("aria-live", "assertive");
box.textContent = message;
box.style.cssText = "position:fixed;z-index:2147483647;left:12px;right:12px;top:12px;padding:12px 16px;border-radius:10px;background:#7a2100;color:#fff;font:600 15px/1.4 system-ui,sans-serif;box-shadow:0 3px 14px #0008";
document.body.appendChild(box);
}
if (document.body) insert();
else document.addEventListener("DOMContentLoaded", insert, { once: true });
}
function load() {
var raw = readRaw(SAVE_KEY);
if (raw) {
try {
var parsed = JSON.parse(raw);
if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
showNotice("Der gespeicherte Spielstand hat ein ungültiges Format. Es wird zunächst ein leerer Stand geladen; sichere die Daten, bevor du den Spielstand zurücksetzt.");
} catch (error) {
showNotice("Der gespeicherte Spielstand ist beschädigt. Die Originaldaten bleiben erhalten, bis du erneut speicherst.");
}
}
return {};
}
function save(value) {
if (!value || typeof value !== "object" || Array.isArray(value)) return false;
var serialized;
try { serialized = JSON.stringify(value); }
catch (error) { showNotice("Der Spielstand konnte nicht gespeichert werden."); return false; }
if (typeof serialized !== "string") return false;
try {
var previous = readRaw(SAVE_KEY);
if (previous && !backupWrittenThisPage) {
try { global.localStorage.setItem(BACKUP_KEY, previous); backupWrittenThisPage = true; }
catch (backupError) { /* Keep the primary save writable if storage is nearly full. */ }
}
global.localStorage.setItem(SAVE_KEY, serialized);
return true;
} catch (error) {
showNotice("Speichern fehlgeschlagen (Browser-Speicher voll oder gesperrt). Exportiere bzw. sichere deinen Spielstand, bevor du fortfährst.");
return false;
}
}
global.TZStorage = Object.freeze({ load: load, save: save, backupKey: BACKUP_KEY });
global.addEventListener("error", function (event) {
var target = event.target;
if (target && target.tagName === "SCRIPT" && target.src) {
showNotice("Eine Spiel-Bibliothek konnte nicht geladen werden. Prüfe die Internetverbindung und lade die Seite neu. Fehlende Datei: " + target.src);
}
}, true);
})(window);
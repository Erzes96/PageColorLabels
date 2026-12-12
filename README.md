# Farbetiketten für InDesign-Seiten

Ein Startskript für Adobe InDesign, das die Benutzung der nativen **Farbetiketten** per Tastenkürzel ermöglicht. Erfordert Adobe InDesign 2026 (21.0) oder höher.

---

## Funktionen

- **Zehn Befehle:** neun Farben und „Keine Farbe“, jeweils mit eigenem Tastenkürzel belegbar.
- **Umschalten:** Drücken desselben Tastenkürzels entfernt die Farbe wieder.
- **Mehrere Seiten:** Das Skript berücksichtigt die Auswahl im Seiten-Bedienfeld, also einzelne Seiten, mehrere Seiten, Druckbögen und Musterseiten.
- **Schritt-für-Schritt Änderungen:** Jede Änderung lässt sich mit (⌘Z / Strg+Z) rückgängig machen.
- **Automatischer Start:** Das Skript startet nach der Einrichtung sich bei jedem Start von InDesign automatisch.

---

## Farbbelegung

| Befehl                    | Empfohlenes Kürzel (Mac) |
| ------------------------- | ------------------------ |
| Farbetikett-0_Keine Farbe | Ctrl+0                   |
| Farbetikett-1_Rot         | Ctrl+1                   |
| Farbetikett-2_Gelb        | Ctrl+2                   |
| Farbetikett-3_Grün        | Ctrl+3                   |
| Farbetikett-4_Orange      | Ctrl+4                   |
| Farbetikett-5_Blau        | Ctrl+5                   |
| Farbetikett-6_Violett     | Ctrl+6                   |
| Farbetikett-7_Rosa        | Ctrl+7                   |
| Farbetikett-8_Grau        | Ctrl+8                   |
| Farbetikett-9_Schwarz     | Ctrl+9                   |

> **Windows:** Unter Windows sind Strg+1 bis Strg+0 bereits belegt (z. B. für Zoomstufen). Der Dialog _Tastaturbefehle_ zeigt unter „Derzeit zugewiesen“, ob ein Kürzel schon vergeben ist.

---

## Installation

1. InDesign Skripte-Bedienfeld öffnen: **Fenster → Hilfsprogramme → Skripte**.
2. Mit der rechten Maustaste auf **Benutzer** klicken und **Im Finder anzeigen** (Mac) bzw. **Im Explorer anzeigen** (Windows) wählen. Es öffnet sich der Ordner **Scripts**.
3. Dort einen neuen Ordner mit dem exakten Namen **`Startup Scripts`** anlegen, falls dieser noch nicht existiert.
4. `PageColorLabels.jsx` in diesen Ordner kopieren.
5. InDesign neu starten.

Die Ordnerstruktur sieht danach so aus:

```
Scripts
├── Scripts Panel
└── Startup Scripts
    └── PageColorLabels.jsx
```

## Tastenkürzel einrichten

1. Auf **Bearbeiten → Tastaturbefehle …** klicken.
2. Auf **Neuer Satz …** klicken und einen neuen Satz anlegen, basierend auf dem aktuellen Satz z. B. _Farbetiketten_.
3. Unter **Produktbereich** den Bereich _Skripte_ wählen. Die Befehle werden als _Benutzer: PageColorLabels: Farbetikett ..._ gelistet. (Ab InDesign 22.0 ist es möglich, nach dem Begriff _Farbetikett_ zu suchen.)
4. Befehl auswählen, in das Feld **Neuer Tastaturbefehl** klicken und die gewünschte Tastenkombination drücken.
5. Auf **Zuweisen** klicken. Schritte 4 und 5 für alle zehn Befehle wiederholen.
6. Abschließend mit **Speichern** und **OK** bestätigen.

---

## Benutzung

1. Im **Seiten-Bedienfeld** eine oder mehrere Seiten markieren.
2. Farbetikett durch drücken der gewählten Tastenkombination zuweisen.

| Ausgangslage                                          | Ergebnis                         |
| ----------------------------------------------------- | -------------------------------- |
| Mindestens eine markierte Seite hat eine andere Farbe | Alle bekommen die gewählte Farbe |
| Alle markierten Seiten haben bereits diese Farbe      | Die Farbe wird entfernt          |
| Kürzel für „Keine Farbe“                              | Die Farbe wird immer entfernt    |

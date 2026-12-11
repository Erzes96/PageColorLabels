# Farbetiketten für InDesign-Seiten

Ein Startskript für Adobe InDesign, das die Benutzung der nativen **Farbetiketten** per Tastenkürzel ermöglicht. Erfordert Adobe InDesign 2022 (17.0) oder höher.

---

## Funktionen

- **Zehn Befehle:** neun Farben und „Keine Farbe“, jeweils mit eigenem Tastenkürzel belegbar.
- **Umschalten (Toggle):** Drücken Sie dasselbe Kürzel erneut, wird die Farbe wieder entfernt.
- **Mehrere Seiten:** Das Skript berücksichtigt die Auswahl im Seiten-Bedienfeld, also einzelne Seiten, mehrere Seiten, Druckbögen und Musterseiten.
- **Ein Rückgängig-Schritt:** Jede Änderung lässt sich mit einem einzigen Rückgängig (⌘Z / Strg+Z) zurücknehmen.
- **Automatischer Start:** Das Skript lädt sich bei jedem Start von InDesign selbst. Sie müssen es nicht manuell ausführen.

---

## Farbbelegung

| Befehl                    | Empfohlenes Kürzel (Mac) |
| ------------------------- | ------------------------ |
| Farbetikett 1 Rot         | Ctrl+1                   |
| Farbetikett 2 Gelb        | Ctrl+2                   |
| Farbetikett 3 Grün        | Ctrl+3                   |
| Farbetikett 4 Orange      | Ctrl+4                   |
| Farbetikett 5 Blau        | Ctrl+5                   |
| Farbetikett 6 Violett     | Ctrl+6                   |
| Farbetikett 7 Magenta     | Ctrl+7                   |
| Farbetikett 8 Grau        | Ctrl+8                   |
| Farbetikett 9 Schwarz     | Ctrl+9                   |
| Farbetikett 0 Keine Farbe | Ctrl+0                   |

> **Windows:** Unter Windows sind Strg+1 bis Strg+0 bereits belegt (z. B. für Zoomstufen). Der Dialog _Tastaturbefehle_ zeigt unter „Derzeit zugewiesen“, ob ein Kürzel schon vergeben ist.

---

## Installation

1. InDesign Skripte-Bedienfeld öffnen: **Fenster → Hilfsprogramme → Skripte**.
2. Mit der rechten Maustaste auf **Benutzer** klicken und **Im Finder anzeigen** (Mac) bzw. **Im Explorer anzeigen** (Windows) wählen. Es öffnet sich der Ordner **Scripts Panel**.
3. Eine Ebene höher wechseln in den Ordner **Scripts**.
4. Dort einen neuen Ordner mit dem exakten Namen **`Startup Scripts`** anlegen, falls dieser noch nicht existiert.
5. `PageColorLabels.jsx` in diesen Ordner kopieren.
6. InDesign neu starten.

Die Ordnerstruktur sieht danach so aus:

```
Scripts
├── Scripts Panel
└── Startup Scripts
    └── PageColorLabels.jsx
```

## Tastenkürzel einrichten

1. Auf **Bearbeiten → Tastaturbefehle …** klicken.
2. Auf **Neuer Satz …** klicken und einen neuen Satz anlegen, basierend auf dem aktuellen Satz.
3. Unter **Produktbereich** den Bereich _Skripte_ wählen oder nach _Farbetikett_ suchen.
4. Befehl auswählen, in das Feld **Neuer Tastaturbefehl** klicken und die gewünschte Tastenkombination drücken.
5. Auf **Zuweisen** klicken. Schritte 4 und 5 für alle zehn Befehle wiederholen.
6. Abschließend mit **OK** bestätigen.

Die Kürzel bleiben auch nach einem Neustart erhalten, weil das Skript seine Befehle jedes Mal unter demselben Namen anlegt.

---

## Benutzung

1. Im **Seiten-Bedienfeld** eine oder mehrere Seiten markieren.
2. Farbetikett durch drücken der gewählten Tastenkombination zuweisen.

| Ausgangslage                                          | Ergebnis                         |
| ----------------------------------------------------- | -------------------------------- |
| Mindestens eine markierte Seite hat eine andere Farbe | Alle bekommen die gewählte Farbe |
| Alle markierten Seiten haben bereits diese Farbe      | Die Farbe wird entfernt          |
| Kürzel für „Keine Farbe“                              | Die Farbe wird immer entfernt    |

**Ersatzverhalten:** Ist im Seiten-Bedienfeld nichts markiert oder das Bedienfeld geschlossen, wirkt das Skript auf die Seiten der markierten Objekte. Ist auch kein Objekt markiert, wirkt es auf den aktuell sichtbaren Druckbogen.

> Alle Befehle finden sich außerdem im Menü unter **Layout → Farbetiketten**.

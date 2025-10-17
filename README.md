# ZutatenZirkus - Drachenatem-Curry - Die Prüfung!

Ein Rezeptprojekt mit JavaScript-Eingabevalidierung und if-else-Logik.

## Projektbeschreibung

Diese Webseite zeigt das Rezept "Drachenatem-Curry" und demonstriert robuste JavaScript-Programmierung mit Eingabevalidierung. Das Projekt prüft Benutzereingaben und verhindert unsinnige Berechnungen.

## Berechnungsfunktion

- **Automatische Berechnung**: Zutatenmenge wird mit Portionszahl multipliziert
- **Console-Ausgabe**: Ergebnisse werden in der Browser-Konsole angezeigt

## Prüfungsfunktion

- **Eingabevalidierung**: Prüfung ob Portionsmenge > 0
- **if-else-Logik**: Unterschiedliche Behandlung für gültige/ungültige Eingaben
- **Fehlerbehandlung**: Alert-Meldung bei ungültigen Werten
- **Robuster Code**: Verhindert sinnlose Berechnungen

## Funktionsweise

**Bei gültigen Eingaben (portionsmenge > 0):**
- Berechnung wird durchgeführt
- Ergebnisse in der Konsole ausgegeben

**Bei ungültigen Eingaben (portionsmenge ≤ 0):**
- Alert-Meldung: "Fehler: Die Portionsmenge muss größer als 0 sein!"
- Keine Berechnung wird durchgeführt

## Technische Hinweise

### Favicon 404-Fehler
**Problem:** Browser-Konsole zeigt "GET favicon.ico 404 (Not Found)" Fehler

**Ursache:** Browser sucht automatisch nach einem Website-Icon, das nicht vorhanden ist

**Lösung:** Hinzufügung von `<link rel="icon" href="data:,">` im HTML-Head verhindert die Favicon-Anfrage

**Auswirkung:** Dieser Fehler beeinträchtigt die JavaScript-Funktionalität nicht - er ist rein kosmetisch


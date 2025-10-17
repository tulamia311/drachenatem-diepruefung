// ZutatenZirkus - Drachenatem JavaScript - Die Prüfung!

// Variable für die Portionsmenge
let portionsmenge = 2;

// Neue Variable für die Zutatenmenge
let zutatenMenge = 200;

// Prüfung der Eingabe mit if-else-Anweisung
if (portionsmenge <= 0) {
    // Ungültige Eingabe - Hinweis mit alert()
    alert("Fehler: Die Portionsmenge muss größer als 0 sein!");
} else {
    // Gültige Eingabe - Berechnung und Ausgabe
    let berechneteMenge = zutatenMenge * portionsmenge;

    console.log("Portionsmenge: " + portionsmenge);
    console.log("Zutatenmenge: " + zutatenMenge);
    console.log("Berechnete Portionsmenge: " + berechneteMenge);
}

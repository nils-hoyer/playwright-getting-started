import { test, expect } from '@playwright/test';

// Registrierung
//
// Die Registrierung: /registration

// Aufgabe 1
// Registriere einen neuen User. Starte auf der Startseite und klicke dich bis zum Formular durch.
// Prüfe, dass nach der Registrierung der User-Avatar sichtbar ist.
// Tipp: Die E-Mail muss bei jedem Testlauf neu sein, z. B. mit Date.now().


// Aufgabe 2
// Versuche dich mit der bereits vorhandenen E-Mail "max@mail.de" zu registrieren.
// Prüfe, dass die Meldung "E-Mail-Adresse bereits vorhanden" erscheint.


// Aufgabe 3
// Klicke auf "Konto erstellen", ohne etwas auszufüllen.
// Prüfe, dass alle Pflichtfelder ungültig sind.
// Tipp: Mit locator.evaluate() kannst du im Browser element.checkValidity() aufrufen.

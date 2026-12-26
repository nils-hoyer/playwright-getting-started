import { test, expect } from '@playwright/test';

// Grundlagen: Locators, Actions & Assertions
//
// Die Startseite erreichst du mit page.goto('/'), die baseURL steht in playwright.config.js.
// Eine Übersicht aller Befehle findest du in docs/cheatsheet.md.

// Aufgabe 1
// Schreibe einen Test, der die Startseite öffnet.
// Prüfe, dass das Login-Icon (Test-ID "login-icon") und der Link "Hosen" (Rolle "link") sichtbar sind.
// Tipp: Mit { exact: true } findet getByRole() nur Links, die genau so heißen.


// Aufgabe 2
// Schreibe einen Test, der auf der Startseite im Suchfeld nach "Hemd" sucht.
// Prüfe, dass sich die URL auf die Suchseite ändert und das Produkt "Business Hemd" sichtbar ist.

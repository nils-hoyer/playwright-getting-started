import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

// Page Objects – Lösungen
//
// Aufgabe 1: siehe pages/login-page.js
// Aufgabe 2: siehe pages/components/header.js

// Aufgabe 3
test('should login successfully with page object', async ({ page }) => {
  //GIVEN
  const loginPage = new LoginPage(page);
  await loginPage.goto();

  //WHEN
  await loginPage.login('max@mail.de', '12345');

  //THEN
  await expect(loginPage.header.containerUserAvatar).toContainText('MM');
});

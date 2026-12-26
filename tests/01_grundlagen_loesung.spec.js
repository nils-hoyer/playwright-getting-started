import { test, expect } from '@playwright/test';

// Grundlagen: Locators, Actions & Assertions – Lösungen

// Aufgabe 1
test('should show login icon and navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('login-icon')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Hosen', exact: true })).toBeVisible();
});

// Aufgabe 2
test('should find product via search', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('nav-search-input').fill('Hemd');
  await page.getByTestId('nav-search-input').press('Enter');
  await expect(page).toHaveURL(/\/search\?filter=Hemd/);
  await expect(page.getByTestId('product-item').filter({ hasText: 'Business Hemd' })).toBeVisible();
});

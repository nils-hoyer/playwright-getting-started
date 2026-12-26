import { test, expect } from '@playwright/test';

// Produktliste – Lösungen

// Aufgabe 1
test('should open multiple products', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Anzughose Anzughose hosen 79.' }).click();
  await expect(page.getByTestId('product-title')).toContainText('Anzughose');
  await page.getByTestId('header-logo-link').click();
  await page.getByRole('link', { name: 'Business Hemd Business Hemd' }).click();
  await expect(page.getByTestId('product-title')).toContainText('Business Hemd');
  await page.getByTestId('header-logo-link').click();
  await page.getByRole('link', { name: 'Cardigan Cardigan pullover 49' }).click();
  await expect(page.getByTestId('product-title')).toContainText('Cardigan');
});

// Aufgabe 2
test('should open multiple products with filter', async ({ page }) => {
  await page.goto('/');
  //filter variant 1
  await page.getByTestId('product-item').filter({ hasText: 'Anzughose' }).click();
  await expect(page.getByTestId('product-title')).toContainText('Anzughose');
  await page.getByTestId('header-logo-link').click();
  //filter variant 2
  await page.getByTestId('product-item').nth(1).click();
  await expect(page.getByTestId('product-title')).toContainText('Business Hemd');
  await page.getByTestId('header-logo-link').click();
  //filter variant 3
  await page.getByTestId('product-item').last().click();
  await expect(page.getByTestId('product-title')).toContainText('Zip-Up Hoodie');
});

// Aufgabe 3
test('should have 6 products in Hemden category', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('nav-link-hemden').click();
  await expect(page.getByTestId('product-item').first()).toContainText('Business Hemdhemden34.99 €');
  await expect(page.getByTestId('product-item').last()).toContainText('Tank Tophemden14.99 €');
  await expect(page.getByTestId('product-item')).toHaveCount(6);
});

import { test, expect } from '@playwright/test';

// Produktdetails – Lösungen

// Aufgabe 1
test('should add product to basket', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Anzughose Anzughose hosen 79.' }).click();
  await page.getByTestId('product-size-m').click();
  await page.getByTestId('product-add-button').click();
  await expect(page.locator('[id="1"]')).toContainText('Anzughose wurde zum Warenkorb hinzugefügt');
  await expect(page.getByTestId('basket-icon').locator('div')).toContainText('1 Artikel im Warenkorb, Warenkorb anzeigen');
  await page.getByTestId('basket-icon').click();
  await expect(page.locator('h2')).toContainText('Anzughose');
});

// Aufgabe 2
test('should not add product to basket without size selection', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Anzughose Anzughose hosen 79.' }).click();
  await expect(page.getByTestId('product-add-button')).toBeDisabled();
});

// Aufgabe 3
test('should show product data', async ({ page }) => {
  await page.goto('/products/b55918cf-e8ad-4791-9825-1d0693d3f68f');
  await expect.poll(() =>
    page.getByTestId('product-image').evaluate(element => element.naturalWidth)
  ).toBeGreaterThan(0);
  await expect(page.getByTestId('product-title')).toHaveText('Anzughose');
  await expect(page.getByTestId('product-price')).toHaveText('79.99 €');
  await expect(page.getByTestId('product-description')).toHaveText('Eine elegante Anzughose. Perfekt für geschäftliche Anlässe oder besondere Events. Maßgeschneidert für eine schlanke, professionelle Passform. Das zeitlose Design macht sie zu einem Kleiderschrank-Essential.');
  await expect(page.getByTestId('product-size-m')).toHaveText('M');
  await expect(page.getByTestId('product-size-l')).toHaveText('L');
  await expect(page.getByTestId('product-size-xl')).toHaveText('XL');
});

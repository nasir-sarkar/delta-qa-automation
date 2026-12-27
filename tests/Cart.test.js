import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage.js';
import { CartPage } from '../pages/CartPage.js';

test.beforeEach(async ({ page }) => {

  const product = new ProductPage(page);

  await product.pageOpen(process.env.BASE_URL + 'product.html?id=fleece-tracksuit');
  await product.selectSize('M');
  await product.clickAddToCart();
  await expect(product.addedMessage).toBeVisible();
  await product.clickViewCart();
});

test('Added product is shown in the cart', async ({ page }) => {

  const cart = new CartPage(page);

  await expect(cart.lines).toHaveCount(1);
  await expect(cart.lineNames).toHaveText(['Delta Fleece Tracksuit']);
  await expect(cart.lineDetails).toContainText(['Black · M']);
  await expect(cart.total).toHaveText('$180.00');
});

test('Increase and decrease quantity', async ({ page }) => {

  const cart = new CartPage(page);

  await cart.clickIncrease();

  await expect(cart.quantityInput).toHaveValue('2');
  await expect(cart.total).toHaveText('$360.00');

  await cart.clickDecrease();

  await expect(cart.quantityInput).toHaveValue('1');
  await expect(cart.total).toHaveText('$180.00');
});

test('Valid promo code', async ({ page }) => {

  const cart = new CartPage(page);

  await cart.applyPromo('demo10');

  await expect(cart.promoMessage).toHaveText('DEMO10 applied: 10% off your products.');
  await expect(cart.discount).toHaveText('−$18.00');
  await expect(cart.total).toHaveText('$162.00');
});

test('Wrong promo code', async ({ page }) => {

  const cart = new CartPage(page);

  await cart.applyPromo('ABC');

  await expect(cart.promoMessage).toHaveText('“ABC” is not a valid code. Try DEMO10.');
  await expect(cart.discountRow).toBeHidden();
});

test('Empty promo code', async ({ page }) => {

  const cart = new CartPage(page);

  await cart.applyPromo('');

  await expect(cart.promoMessage).toHaveText('Enter a promo code first.');
});

test('Remove promo code', async ({ page }) => {

  const cart = new CartPage(page);

  await cart.applyPromo('DEMO10');
  await expect(cart.total).toHaveText('$162.00');
  await cart.applyPromo('');

  await expect(cart.promoMessage).toHaveText('Promo code removed.');
  await expect(cart.total).toHaveText('$180.00');
});

test('Cart stays after reload', async ({ page }) => {

  const cart = new CartPage(page);

  await expect(cart.lines).toHaveCount(1);
  await page.reload();

  await expect(cart.lines).toHaveCount(1);
});

test('Remove product from the cart', async ({ page }) => {

  const cart = new CartPage(page);

  await cart.clickRemove();

  await expect(cart.lines).toHaveCount(0);
  await expect(cart.emptyMessage).toContainText('Your cart is empty.');
});

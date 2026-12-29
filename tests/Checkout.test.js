import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { ConfirmationPage } from '../pages/ConfirmationPage.js';
import { shippingData, billingData, cardData } from '../testData/testData.js';

test.beforeEach(async ({ page }) => {

  const product = new ProductPage(page);
  const checkout = new CheckoutPage(page);

  await product.pageOpen(process.env.BASE_URL + 'product.html?id=fleece-tracksuit');
  await product.selectSize('M');
  await product.clickAddToCart();
  await expect(product.addedMessage).toBeVisible();
  await checkout.pageOpen(process.env.BASE_URL + 'checkout.html');
});

test('Required fields', async ({ page }) => {

  const checkout = new CheckoutPage(page);

  await checkout.clickPlaceOrder();

  await expect(checkout.errorSummary).toBeVisible();
  await expect(checkout.errorCount).toHaveText('11 fields');
  await expect(checkout.errorList).toHaveCount(11);
});

test('Wrong email and card number', async ({ page }) => {

  const checkout = new CheckoutPage(page);

  await checkout.fillEmail('abc');
  await checkout.fillCardNumber('1234 5678 9012 3456');
  
  await checkout.cardNumberInput.blur();
  await checkout.clickPlaceOrder();

  await expect(checkout.emailError).toHaveText('Enter an email address, like alex@example.com.');
  await expect(checkout.cardNumberError).toContainText('This card number is not valid.');
});

test('Known bug: WebKit ignores first Place order click', async ({ page, browserName }) => {

  const checkout = new CheckoutPage(page);

  test.fail(browserName === 'webkit', 'Button re-renders during the click');

  await checkout.fillEmail('abc');
  await checkout.fillCardNumber('1234 5678 9012 3456');
  await checkout.clickPlaceOrder();

  await expect(checkout.emailError).toHaveText('Enter an email address, like alex@example.com.');
});

test('Express delivery and gift wrap price', async ({ page }) => {

  const checkout = new CheckoutPage(page);

  await expect(checkout.shipping).toHaveText('Free');

  await checkout.selectExpress();
  await checkout.clickGiftWrap();
  await checkout.fillGiftMessage('Happy Birthday');

  await expect(checkout.shipping).toHaveText('$9.90');
  await expect(checkout.giftWrapPrice).toHaveText('$4.00');
  await expect(checkout.giftMessageCount).toHaveText('14 / 150');
  await expect(checkout.total).toHaveText('$193.90');
});

test('Declined card', async ({ page }) => {

  const checkout = new CheckoutPage(page);

  await checkout.fillEmail(shippingData.email);
  await checkout.fillShipping(shippingData);
  await checkout.selectCountry(0);
  await checkout.fillCard(cardData);
  await checkout.fillCardNumber(cardData.declinedNumber);
  await checkout.acceptTerms();
  await checkout.clickPlaceOrder();

  await expect(checkout.paymentDeclined).toContainText('Your card was declined.');
  await expect(page).toHaveURL(/checkout/);
});

test('Place order successfully', async ({ page }) => {

  const checkout = new CheckoutPage(page);
  const confirmation = new ConfirmationPage(page);

  await checkout.fillEmail(shippingData.email);
  await checkout.fillShipping(shippingData);
  await checkout.selectCountry(0);
  await checkout.fillCard(cardData);
  await checkout.acceptTerms();
  await checkout.clickPlaceOrder();

  await expect(page).toHaveURL(/confirmation/);
  await expect(confirmation.title).toHaveText('Thank you, Nasir!');
  await expect(confirmation.orderNumber).toHaveText(/^GD-\d{5}$/);
  await expect(confirmation.email).toHaveText(shippingData.email);
  await expect(confirmation.payment).toHaveText('Card ending in 4242');
  await expect(confirmation.total).toHaveText('$180.00');
});

test('Place order with express, gift wrap and billing address', async ({ page }) => {

  const checkout = new CheckoutPage(page);
  const confirmation = new ConfirmationPage(page);

  await checkout.fillEmail(shippingData.email);
  await checkout.fillShipping(shippingData);
  await checkout.selectCountry(1);
  await checkout.selectExpress();
  await checkout.clickGiftWrap();
  await checkout.fillGiftMessage('Happy Birthday');
  await checkout.fillCard(cardData);
  await checkout.clickBillingSame();
  await checkout.fillBilling(billingData);
  await checkout.acceptTerms();
  await checkout.clickPlaceOrder();

  await expect(confirmation.delivery).toHaveText('Express — 1 to 2 business days');
  await expect(confirmation.address).toContainText('Canada');
  await expect(confirmation.billing).toContainText('Chattogram 4000');
  await expect(confirmation.giftMessage).toContainText('Happy Birthday');
  await expect(confirmation.total).toHaveText('$193.90');
});

test('Known bug: Expired card date is accepted', async ({ page }) => {

  const checkout = new CheckoutPage(page);

  test.fail();

  await checkout.fillCardExpiry('01 / 20');
  await checkout.clickPlaceOrder();

  await expect(checkout.cardExpiryError).toBeVisible();
});

test('Checkout with an empty cart', async ({ page }) => {

  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await cart.pageOpen(process.env.BASE_URL + 'cart.html');
  await cart.clickRemove();
  await expect(cart.emptyMessage).toBeVisible();
  await checkout.pageOpen(process.env.BASE_URL + 'checkout.html');

  await expect(checkout.emptyMessage).toContainText('there is nothing to check out yet');
});
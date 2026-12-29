import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HeaderPage } from '../pages/HeaderPage.js';
import { HomePage } from '../pages/HomePage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { ConfirmationPage } from '../pages/ConfirmationPage.js';
import { shippingData, cardData } from '../testData/testData.js';

test('Login, search, buy a product and sign out', async ({ page }) => {

  const login = new LoginPage(page);
  const header = new HeaderPage(page);
  const home = new HomePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const confirmation = new ConfirmationPage(page);

  await login.pageOpen(process.env.BASE_URL + 'login.html');
  await login.fillEmail(process.env.TEST_EMAIL);
  await login.fillPassword(process.env.TEST_PASSWORD);
  await login.clickSignIn();
  await expect(header.accountLink).toHaveText(process.env.TEST_EMAIL);

  await home.searchProduct('tracksuit');
  await expect(home.productCards).toHaveCount(2);
  await home.openProduct('fleece-tracksuit');

  await product.selectColor('grey');
  await product.selectSize('M');
  await product.clickIncrease();
  await product.clickAddToCart();
  await expect(product.addedMessage).toBeVisible();
  await product.clickViewCart();

  await cart.applyPromo('DEMO10');
  await expect(cart.total).toHaveText('$324.00');
  await cart.clickCheckout();

  await expect(checkout.emailInput).toHaveValue(process.env.TEST_EMAIL);
  await checkout.fillShipping(shippingData);
  await checkout.selectCountry(0);
  await checkout.fillCard(cardData);
  await checkout.acceptTerms();
  await checkout.clickPlaceOrder();

  await expect(confirmation.title).toHaveText('Thank you, Nasir!');
  await expect(confirmation.total).toHaveText('$324.00');

  await header.clickSignOut();
  await expect(header.accountLink).toHaveText('Sign In');
});

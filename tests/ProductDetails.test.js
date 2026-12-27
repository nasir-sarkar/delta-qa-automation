import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { productData } from '../testData/testData.js';

for (let i=0; i < productData.length; i++){

  test(`Open product details ${i + 1}`, async ({ page }) => {

    const home = new HomePage(page);
    const product = new ProductPage(page);

    await home.pageOpen(process.env.BASE_URL);
    await home.openProduct(productData[i].id);

    await expect(product.name).toHaveText(productData[i].name);
    await expect(product.price).toHaveText(productData[i].price);
    await expect(product.breadcrumb).toHaveText(productData[i].name);
  });
}

test('Size is required to add to cart', async ({ page }) => {

  const product = new ProductPage(page);

  await product.pageOpen(process.env.BASE_URL + 'product.html?id=fleece-tracksuit');
  await product.clickAddToCart();

  await expect(product.sizeError).toHaveText('Please select a size.');
  await expect(product.cartCount).toBeHidden();
});

test('Sold out size is disabled', async ({ page }) => {

  const product = new ProductPage(page);

  await product.pageOpen(process.env.BASE_URL + 'product.html?id=fleece-tracksuit');

  await expect(product.sizeInput('XXL')).toBeDisabled();
  await expect(product.sizeInput('M')).toBeEnabled();
});

test('Select colour and size then add to cart', async ({ page }) => {

  const product = new ProductPage(page);

  await product.pageOpen(process.env.BASE_URL + 'product.html?id=fleece-tracksuit');
  await product.selectColor('indigo');
  await product.selectSize('M');
  await product.clickIncrease();
  await product.clickAddToCart();

  await expect(product.colorShown).toHaveText('Midnight Indigo');
  await expect(product.addedMessage).toHaveText('Added 2 × Delta Fleece Tracksuit (Midnight Indigo, M) to your cart.');
  await expect(product.cartCount).toHaveText('2');
});

test('Quantity cannot go below 1 or above 5', async ({ page }) => {

  const product = new ProductPage(page);

  await product.pageOpen(process.env.BASE_URL + 'product.html?id=fleece-tracksuit');

  await expect(product.decreaseButton).toBeDisabled();

  await product.fillQuantity('10');

  await expect(product.quantityInput).toHaveValue('5');
  await expect(product.increaseButton).toBeDisabled();

  await product.clickDecrease();

  await expect(product.quantityInput).toHaveValue('4');
});

test('Cart line limit message', async ({ page }) => {

  const product = new ProductPage(page);

  await product.pageOpen(process.env.BASE_URL + 'product.html?id=fleece-tracksuit');
  await product.selectSize('M');
  await product.fillQuantity('5');
  await product.clickAddToCart();
  await expect(product.cartCount).toHaveText('5');
  await product.clickAddToCart();

  await expect(product.addedMessage).toHaveText('You already have 5 × Delta Fleece Tracksuit (Black, M) in your cart: that is the most you can order.');
  await expect(product.cartCount).toHaveText('5');
});

test('Save product button', async ({ page }) => {

  const product = new ProductPage(page);

  await product.pageOpen(process.env.BASE_URL + 'product.html?id=fleece-tracksuit');
  await product.clickSave();

  await expect(product.saveButton).toHaveText('Saved');

  await product.clickSave();

  await expect(product.saveButton).toHaveText('Save');
});

test('Product details and delivery sections', async ({ page }) => {

  const product = new ProductPage(page);

  await product.pageOpen(process.env.BASE_URL + 'product.html?id=fleece-tracksuit');

  await expect(product.specs).toBeHidden();

  await product.clickSpecs();
  await product.clickDelivery();

  await expect(product.specs).toBeVisible();
  await expect(product.deliveryPanel).toContainText('Standard delivery is free');
});

test('Wrong product id', async ({ page }) => {

  const product = new ProductPage(page);

  await product.pageOpen(process.env.BASE_URL + 'product.html?id=abc');

  await expect(product.notFoundTitle).toHaveText('This product does not exist');

  await product.clickBackToShop();

  await expect(page).not.toHaveURL(/product/);
});

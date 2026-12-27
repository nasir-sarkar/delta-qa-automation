import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { searchData, filterData, productData } from '../testData/testData.js';

test.beforeEach(async ({ page }) => {

  const home = new HomePage(page);

  await home.pageOpen(process.env.BASE_URL);
});

test('All products are shown with name and price', async ({ page }) => {

  const home = new HomePage(page);

  await expect(home.title).toHaveText('Streetwear & Tracksuits (14)');
  await expect(home.productCards).toHaveCount(14);

  for (let i=0; i < productData.length; i++){
    await expect(home.productNames.nth(i)).toHaveText(productData[i].name);
    await expect(home.productPrices.nth(i)).toHaveText(productData[i].price);
  }
});

for (let i=0; i < searchData.length; i++){

  test(`Search product ${i + 1}`, async ({ page }) => {

    const home = new HomePage(page);

    await home.searchProduct(searchData[i].text);

    await expect(home.searchStatus).toHaveText(searchData[i].status);
    await expect(home.productCards).toHaveCount(searchData[i].count);
  });
}

test('Show all products after search', async ({ page }) => {

  const home = new HomePage(page);

  await home.searchProduct('tracksuit');
  await expect(home.productCards).toHaveCount(2);
  await home.clickShowAll();

  await expect(home.productCards).toHaveCount(14);
  await expect(home.searchInput).toHaveValue('');
});

for (let i=0; i < filterData.length; i++){

  test(`Filter products ${i + 1}`, async ({ page }) => {

    const home = new HomePage(page);

    await home.clickFilter(filterData[i].value);

    await expect(home.title).toHaveText(filterData[i].title);
    await expect(home.productCards).toHaveCount(filterData[i].count);
  });
}

test('Two filters together', async ({ page }) => {

  const home = new HomePage(page);

  await home.clickFilter('Men');
  await home.clickFilter('Jackets');

  await expect(home.title).toHaveText("Men's Jackets (2)");
  await expect(home.productNames).toHaveText(['Delta Wind Shell', 'Delta Coach Jacket']);
});

test('No product matches the filters', async ({ page }) => {

  const home = new HomePage(page);

  await home.clickFilter('Dresses & Skirts');
  await home.clickFilter('over-100');

  await expect(home.productCards).toHaveCount(0);
  await expect(home.searchStatus).toHaveText('No product matches these filters.');
});

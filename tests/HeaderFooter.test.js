import { test, expect } from '@playwright/test';
import { HeaderPage } from '../pages/HeaderPage.js';
import { HomePage } from '../pages/HomePage.js';

test.beforeEach(async ({ page }) => {

  const header = new HeaderPage(page);

  await header.pageOpen(process.env.BASE_URL);
});

test('Men and Women links', async ({ page }) => {

  const header = new HeaderPage(page);
  const home = new HomePage(page);

  await header.clickMen();
  await expect(home.title).toHaveText("Men's Streetwear (6)");

  await header.clickWomen();
  await expect(home.title).toHaveText("Women's Streetwear (8)");
});

test('Tracksuits, Jackets and New In links', async ({ page }) => {

  const header = new HeaderPage(page);
  const home = new HomePage(page);

  await header.clickTracksuits();
  await expect(home.title).toHaveText('Tracksuits (2)');

  await header.clickJackets();
  await expect(home.title).toHaveText('Jackets (3)');

  await header.clickNewIn();
  await expect(home.title).toHaveText('Streetwear & Tracksuits (14)');
});

test('Search from another page', async ({ page }) => {

  const header = new HeaderPage(page);
  const home = new HomePage(page);

  await header.pageOpen(process.env.BASE_URL + 'contact.html');
  await header.searchFromHeader('tracksuit');

  await expect(home.searchStatus).toHaveText('2 results for “tracksuit”.');
});

test('Logo and bag links', async ({ page }) => {

  const header = new HeaderPage(page);
  const home = new HomePage(page);

  await header.clickBag();
  await expect(page).toHaveURL(/cart/);

  await header.clickLogo();
  await expect(home.title).toHaveText('Streetwear & Tracksuits (14)');
});

test('Help, Sign up and Sign In links', async ({ page }) => {

  const header = new HeaderPage(page);

  await header.clickHelp();
  await expect(page).toHaveURL(/contact/);

  await header.clickSignUp();
  await expect(page).toHaveURL(/register/);

  await header.clickAccountLink();
  await expect(page).toHaveURL(/login/);
});

test('Footer links', async ({ page }) => {

  const header = new HeaderPage(page);

  await header.clickFooterContact();
  await expect(page).toHaveURL(/contact/);

  await header.clickFooterCart();
  await expect(page).toHaveURL(/cart/);

  await header.clickFooterSignIn();
  await expect(page).toHaveURL(/login/);

  await header.clickFooterSignUp();
  await expect(page).toHaveURL(/register/);
});

test('Footer text and languages', async ({ page }) => {

  const header = new HeaderPage(page);

  await expect(header.legalText).toContainText('GoodDeal is a demo store by Delta-QA');
  await expect(header.languageLinks).toHaveCount(8);
});

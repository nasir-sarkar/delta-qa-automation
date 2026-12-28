import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HeaderPage } from '../pages/HeaderPage.js';
import { invalidLoginData } from '../testData/testData.js';

test.beforeEach(async ({ page }) => {

  const login = new LoginPage(page);

  await login.pageOpen(process.env.BASE_URL + 'login.html');
});

test('Login with valid account', async ({ page }) => {

  const login = new LoginPage(page);
  const header = new HeaderPage(page);

  await login.fillEmail(process.env.TEST_EMAIL);
  await login.fillPassword(process.env.TEST_PASSWORD);
  await login.clickSignIn();

  await expect(header.accountLink).toHaveText(process.env.TEST_EMAIL);
  await expect(header.signOutButton).toBeVisible();
});

for (let i=0; i < invalidLoginData.length; i++){

  test(`Login with ${invalidLoginData[i].title}`, async ({ page }) => {

    const login = new LoginPage(page);

    await login.fillEmail(invalidLoginData[i].email);
    await login.fillPassword(invalidLoginData[i].password);
    await login.clickSignIn();

    await expect(login.errorSummary).toBeVisible();
    await expect(login.emailError).toHaveText(invalidLoginData[i].emailError);
    await expect(login.passwordError).toHaveText(invalidLoginData[i].passwordError);
  });
}

test('Show and hide password', async ({ page }) => {

  const login = new LoginPage(page);

  await login.fillPassword('Demo1234');
  await login.clickToggle();

  await expect(login.passwordInput).toHaveAttribute('type', 'text');

  await login.clickToggle();

  await expect(login.passwordInput).toHaveAttribute('type', 'password');
});

test('Sign out from account page', async ({ page }) => {

  const login = new LoginPage(page);
  const header = new HeaderPage(page);

  await login.fillEmail(process.env.TEST_EMAIL);
  await login.fillPassword(process.env.TEST_PASSWORD);
  await login.clickSignIn();
  await expect(header.accountLink).toHaveText(process.env.TEST_EMAIL);
  await header.clickAccountLink();

  await expect(login.accountEmail).toHaveText(process.env.TEST_EMAIL);

  await login.clickSignOut();

  await expect(login.signedOut).toBeVisible();
  await expect(header.accountLink).toHaveText('Sign In');
});

test('Sign out from header', async ({ page }) => {

  const login = new LoginPage(page);
  const header = new HeaderPage(page);

  await login.fillEmail(process.env.TEST_EMAIL);
  await login.fillPassword(process.env.TEST_PASSWORD);
  await login.clickSignIn();
  await header.clickSignOut();

  await expect(header.accountLink).toHaveText('Sign In');
});

test('Create account link', async ({ page }) => {

  const login = new LoginPage(page);

  await login.clickRegisterLink();

  await expect(page).toHaveURL(/register/);
});

import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage.js';
import { invalidPasswordData } from '../testData/testData.js';

test.beforeEach(async ({ page }) => {

  const register = new RegisterPage(page);

  await register.pageOpen(process.env.BASE_URL + 'register.html');
});

test('Required fields', async ({ page }) => {

  const register = new RegisterPage(page);

  await register.clickCreate();

  await expect(register.emailError).toHaveText('Enter an email address.');
  await expect(register.passwordError).toHaveText('Enter your password.');
  await expect(register.confirmError).toHaveText('Enter the password again.');
});

for (let i=0; i < invalidPasswordData.length; i++){

  test(`Weak password ${i + 1}`, async ({ page }) => {

    const register = new RegisterPage(page);

    await register.fillPassword(invalidPasswordData[i]);
    await register.clickCreate();

    await expect(register.passwordError).toHaveText('The password needs at least 8 characters, with one capital letter and one digit.');
  });
}

test('Different passwords', async ({ page }) => {

  const register = new RegisterPage(page);

  await register.fillEmail('tester@example.com');
  await register.fillPassword('Demo1234');
  await register.fillConfirm('Demo12345');
  await register.clickCreate();

  await expect(register.confirmError).toHaveText('The two passwords are different.');
});

test('Email which is not a test address is refused', async ({ page }) => {

  const register = new RegisterPage(page);

  await register.fillEmail('tester@example.com');
  await register.fillPassword('Demo1234');
  await register.fillConfirm('Demo1234');
  await register.clickCreate();

  await expect(register.emailError).toBeVisible();
  await expect(register.sentMessage).toBeHidden();
});

test('Show and hide password', async ({ page }) => {

  const register = new RegisterPage(page);

  await register.clickToggle();

  await expect(register.passwordInput).toHaveAttribute('type', 'text');
});

test('Sign in link', async ({ page }) => {

  const register = new RegisterPage(page);

  await register.clickLoginLink();

  await expect(page).toHaveURL(/login/);
});

test('Confirm account without a link token', async ({ page }) => {

  const register = new RegisterPage(page);

  await register.pageOpen(process.env.BASE_URL + 'confirm.html');

  await expect(register.confirmFailed).toBeVisible();
});

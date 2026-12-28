import { test, expect } from '@playwright/test';
import { RequestPage } from '../pages/RequestPage.js';

test.beforeEach(async ({ page }) => {

  const request = new RequestPage(page);

  await request.pageOpen(process.env.BASE_URL + 'request.html');
});

test('Required fields', async ({ page }) => {

  const request = new RequestPage(page);

  await request.clickSend();

  await expect(request.errorCount).toHaveText('2 fields');
  await expect(request.pageError).toHaveText('Choose a page.');
  await expect(request.caseError).toHaveText('Describe the case you need.');
});

test('Short text and wrong email', async ({ page }) => {

  const request = new RequestPage(page);

  await request.selectPage('Shop');
  await request.fillCase('Short');
  await request.fillEmail('abc');
  await request.clickSend();

  await expect(request.caseError).toHaveText('Write at least 20 characters: your text has 5.');
  await expect(request.emailError).toHaveText('Enter an email address, like alex@example.com.');
  await expect(request.caseCount).toHaveText('5 / 1000');
  await expect(request.sentMessage).toBeHidden();
});

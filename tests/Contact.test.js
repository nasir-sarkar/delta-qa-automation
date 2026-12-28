import { test, expect } from '@playwright/test';
import { ContactPage } from '../pages/ContactPage.js';

test.beforeEach(async ({ page }) => {

  const contact = new ContactPage(page);

  await contact.pageOpen(process.env.BASE_URL + 'contact.html');
});

test('Required fields', async ({ page }) => {

  const contact = new ContactPage(page);

  await contact.clickSend();

  await expect(contact.errorCount).toHaveText('4 fields');
});

test('Wrong order number and short message', async ({ page }) => {

  const contact = new ContactPage(page);

  await contact.fillOrder('123');
  await contact.fillMessage('Hello');
  await contact.clickSend();

  await expect(contact.orderError).toHaveText('Enter the order number as GD- and 5 digits, like GD-10427.');
  await expect(contact.messageError).toHaveText('Write at least 20 characters: your message has 5.');
  await expect(contact.messageCount).toHaveText('5 / 500');
});

test('Send message and send another one', async ({ page }) => {

  const contact = new ContactPage(page);

  await contact.fillName('Nasir Sarkar');
  await contact.fillEmail('tester@example.com');
  await contact.selectTopic('An order');
  await contact.fillOrder('GD-10427');
  await contact.fillMessage('I want to know about my order status.');
  await contact.clickCopy();
  await contact.clickSend();

  await expect(contact.sentMessage).toBeVisible();
  await expect(contact.sentName).toHaveText('Nasir');
  await expect(contact.sentTopic).toHaveText('An order');
  await expect(contact.sentEmail).toHaveText('tester@example.com');
  await expect(contact.ticketNumber).toHaveText(/^GD-T-\d{4}$/);
  await expect(contact.sentCopy).toBeVisible();

  await contact.clickAgain();

  await expect(contact.form).toBeVisible();
  await expect(contact.messageInput).toHaveValue('');
});

test('Request a practice case link', async ({ page }) => {

  const contact = new ContactPage(page);

  await contact.clickRequestLink();

  await expect(page).toHaveURL(/request/);
});

test('Deals page link', async ({ page }) => {

  const contact = new ContactPage(page);

  await contact.clickDealsLink();

  await expect(page).toHaveURL(/deals/);
});

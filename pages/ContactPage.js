import { test, expect } from '@playwright/test';
import { Base } from './Base.js';

class ContactPage extends Base{
  constructor(page){
    super(page);

    this.requestLink = page.locator('a[href="request.html"]');
    this.dealsLink = page.locator('.test-card a[href="deals.html"]');
    this.nameInput = page.locator('#contact-name');
    this.emailInput = page.locator('#contact-email');
    this.orderInput = page.locator('#contact-order');
    this.messageInput = page.locator('#contact-message');
    this.messageCount = page.locator('#contact-message-count');
    this.copyCheckbox = page.locator('#contact-copy');
    this.sendButton = page.locator('#contact-form button[type="submit"]');
    this.errorCount = page.locator('#error-count');
    this.orderError = page.locator('#contact-order-error');
    this.messageError = page.locator('#contact-message-error');
    this.sentMessage = page.locator('#contact-sent');
    this.sentName = page.locator('#sent-name');
    this.sentTopic = page.locator('#sent-topic');
    this.sentEmail = page.locator('#sent-email');
    this.sentCopy = page.locator('#sent-copy');
    this.ticketNumber = page.locator('#ticket-number');
    this.againButton = page.locator('#contact-again');
    this.form = page.locator('#contact-form');
  }

  async fillName(name) {
    await this.nameInput.fill(name);
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async fillOrder(order) {
    await this.orderInput.fill(order);
  }

  async fillMessage(message) {
    await this.messageInput.fill(message);
  }

  async selectTopic(topic) {
    await this.clickElement(this.page.locator(`input[name="topic"][value="${topic}"]`));
  }

  async clickCopy(){
    await this.clickElement(this.copyCheckbox);
  }

  async clickSend(){
    await this.clickElement(this.sendButton);
  }

  async clickAgain(){
    await this.clickElement(this.againButton);
  }

  async clickRequestLink(){
    await this.clickElement(this.requestLink);
  }

  async clickDealsLink(){
    await this.clickElement(this.dealsLink);
  }
}

export {ContactPage};

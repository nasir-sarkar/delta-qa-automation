import { test, expect } from '@playwright/test';
import { Base } from './Base.js';

class RequestPage extends Base{
  constructor(page){
    super(page);

    this.caseInput = page.locator('#request-case');
    this.caseCount = page.locator('#request-case-count');
    this.emailInput = page.locator('#request-email');
    this.sendButton = page.locator('#request-form button[type="submit"]');
    this.errorCount = page.locator('#error-count');
    this.pageError = page.locator('#request-page-error');
    this.caseError = page.locator('#request-case-error');
    this.emailError = page.locator('#request-email-error');
    this.sentMessage = page.locator('#request-sent');
  }

  async selectPage(name) {
    await this.clickElement(this.page.locator(`input[name="page"][value="${name}"]`));
  }

  async fillCase(text) {
    await this.caseInput.fill(text);
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async clickSend(){
    await this.clickElement(this.sendButton);
  }
}

export {RequestPage};

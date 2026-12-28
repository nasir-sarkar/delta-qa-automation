import { test, expect } from '@playwright/test';
import { Base } from './Base.js';

class RegisterPage extends Base{
  constructor(page){
    super(page);

    this.emailInput = page.locator('#register-email');
    this.passwordInput = page.locator('#register-password');
    this.confirmInput = page.locator('#register-confirm');
    this.toggleButton = page.locator('#toggle-register-password');
    this.createButton = page.locator('#register-form button[type="submit"]');
    this.emailError = page.locator('#register-email-error');
    this.passwordError = page.locator('#register-password-error');
    this.confirmError = page.locator('#register-confirm-error');
    this.sentMessage = page.locator('#register-sent');
    this.loginLink = page.locator('#login-link');
    this.confirmFailed = page.locator('#confirm-failed');
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  async fillConfirm(password) {
    await this.confirmInput.fill(password);
  }

  async clickToggle(){
    await this.clickElement(this.toggleButton);
  }

  async clickCreate(){
    await this.clickElement(this.createButton);
  }

  async clickLoginLink(){
    await this.clickElement(this.loginLink);
  }
}

export {RegisterPage};

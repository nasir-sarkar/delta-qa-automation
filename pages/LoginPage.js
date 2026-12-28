import { test, expect } from '@playwright/test';
import { Base } from './Base.js';

class LoginPage extends Base{
  constructor(page){
    super(page);

    this.emailInput = page.locator('#login-email');
    this.passwordInput = page.locator('#login-password');
    this.toggleButton = page.locator('#toggle-password');
    this.signInButton = page.locator('#login-form button[type="submit"]');
    this.emailError = page.locator('#login-email-error');
    this.passwordError = page.locator('#login-password-error');
    this.errorSummary = page.locator('#error-summary');
    this.registerLink = page.locator('#register-link');
    this.accountEmail = page.locator('#account-email');
    this.signOutButton = page.locator('#sign-out');
    this.signedOut = page.locator('#signed-out');
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickToggle(){
    await this.clickElement(this.toggleButton);
  }

  async clickSignIn(){
    await this.clickElement(this.signInButton);
  }

  async clickRegisterLink(){
    await this.clickElement(this.registerLink);
  }

  async clickSignOut(){
    await this.clickElement(this.signOutButton);
  }
}

export {LoginPage};

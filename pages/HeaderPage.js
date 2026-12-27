import { test, expect } from '@playwright/test';
import { Base } from './Base.js';

class HeaderPage extends Base{
  constructor(page){
    super(page);

    this.logo = page.locator('.logo');
    this.newInLink = page.locator('.site-nav a[href="index.html"]');
    this.menLink = page.locator('.site-nav a[href="index.html?gender=men"]');
    this.womenLink = page.locator('.site-nav a[href="index.html?gender=women"]');
    this.tracksuitsLink = page.locator('.site-nav a[href="index.html?category=tracksuits"]');
    this.jacketsLink = page.locator('.site-nav a[href="index.html?category=jackets"]');
    this.helpLink = page.locator('.utility-nav a[href="contact.html"]');
    this.signUpLink = page.locator('.utility-nav a[href="register.html"]');
    this.accountLink = page.locator('[data-account-link]');
    this.signOutButton = page.locator('#header-sign-out');
    this.searchInput = page.locator('#search');
    this.bagLink = page.locator('.bag-link');
    this.cartCount = page.locator('[data-cart-count]');
    this.footerContactLink = page.locator('.site-footer a[href="contact.html"]');
    this.footerCartLink = page.locator('.site-footer a[href="cart.html"]');
    this.footerSignInLink = page.locator('.site-footer a[href="login.html"]');
    this.footerSignUpLink = page.locator('.site-footer a[href="register.html"]');
    this.legalText = page.locator('.site-footer__legal');
    this.languageLinks = page.locator('[data-language-link]');
  }

  async clickLogo(){
    await this.clickElement(this.logo);
  }

  async clickNewIn(){
    await this.clickElement(this.newInLink);
  }

  async clickMen(){
    await this.clickElement(this.menLink);
  }

  async clickWomen(){
    await this.clickElement(this.womenLink);
  }

  async clickTracksuits(){
    await this.clickElement(this.tracksuitsLink);
  }

  async clickJackets(){
    await this.clickElement(this.jacketsLink);
  }

  async clickHelp(){
    await this.clickElement(this.helpLink);
  }

  async clickSignUp(){
    await this.clickElement(this.signUpLink);
  }

  async clickAccountLink(){
    await this.clickElement(this.accountLink);
  }

  async clickSignOut(){
    await this.clickElement(this.signOutButton);
  }

  async clickBag(){
    await this.clickElement(this.bagLink);
  }

  async clickFooterContact(){
    await this.clickElement(this.footerContactLink);
  }

  async clickFooterCart(){
    await this.clickElement(this.footerCartLink);
  }

  async clickFooterSignIn(){
    await this.clickElement(this.footerSignInLink);
  }

  async clickFooterSignUp(){
    await this.clickElement(this.footerSignUpLink);
  }

  async searchFromHeader(text) {
    await this.searchInput.fill(text);
    await this.searchInput.press('Enter');
  }
}

export {HeaderPage};

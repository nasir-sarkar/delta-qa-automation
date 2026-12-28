import { test, expect } from '@playwright/test';
import { Base } from './Base.js';

class CheckoutPage extends Base{
  constructor(page){
    super(page);

    this.emptyMessage = page.locator('#checkout-empty');
    this.emailInput = page.locator('#email');
    this.fullNameInput = page.locator('#full-name');
    this.addressInput = page.locator('#address');
    this.cityInput = page.locator('#city');
    this.postalCodeInput = page.locator('#postal-code');
    this.countryButton = page.locator('#country');
    this.cardNameInput = page.locator('#card-name');
    this.cardNumberInput = page.locator('#card-number');
    this.cardExpiryInput = page.locator('#card-expiry');
    this.cardCvcInput = page.locator('#card-cvc');
    this.expressOption = page.locator('input[value="express"]');
    this.giftWrapCheckbox = page.locator('#gift-wrap');
    this.giftMessageInput = page.locator('#gift-message');
    this.giftMessageCount = page.locator('#gift-message-count');
    this.billingSameCheckbox = page.locator('#billing-same');
    this.billingAddressInput = page.locator('#billing-address');
    this.billingCityInput = page.locator('#billing-city');
    this.billingPostalCodeInput = page.locator('#billing-postal-code');
    this.termsCheckbox = page.locator('#terms');
    this.summaryItems = page.locator('#summary-items .summary__item');
    this.subtotal = page.locator('#summary-subtotal');
    this.discount = page.locator('#summary-discount');
    this.shipping = page.locator('#summary-shipping');
    this.giftWrapPrice = page.locator('#summary-wrap');
    this.total = page.locator('#summary-total');
    this.placeOrderButton = page.locator('#place-order');
    this.paymentDeclined = page.locator('#payment-declined');
    this.errorSummary = page.locator('#error-summary');
    this.errorCount = page.locator('#error-count');
    this.errorList = page.locator('#error-list li');
    this.signInLink = page.locator('#checkout-sign-in a');
    this.cardExpiryError = page.locator('#card-expiry-error');
    this.cardNumberError = page.locator('#card-number-error');
    this.emailError = page.locator('#email-error');
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async fillCardNumber(number) {
    await this.cardNumberInput.fill(number);
  }

  async fillCardExpiry(expiry) {
    await this.cardExpiryInput.fill(expiry);
  }

  async fillShipping(data) {
    await this.fullNameInput.fill(data.fullName);
    await this.addressInput.fill(data.address);
    await this.cityInput.fill(data.city);
    await this.postalCodeInput.fill(data.postalCode);
  }

  async selectCountry(index) {
    await this.clickElement(this.countryButton);
    await this.clickElement(this.page.locator(`#country-option-${index}`));
  }

  async fillCard(data) {
    await this.cardNameInput.fill(data.cardName);
    await this.cardNumberInput.fill(data.cardNumber);
    await this.cardExpiryInput.fill(data.expiry);
    await this.cardCvcInput.fill(data.cvc);
  }

  async fillBilling(data) {
    await this.billingAddressInput.fill(data.address);
    await this.billingCityInput.fill(data.city);
    await this.billingPostalCodeInput.fill(data.postalCode);
  }

  async fillGiftMessage(message) {
    await this.giftMessageInput.fill(message);
  }

  async selectExpress(){
    await this.clickElement(this.expressOption);
  }

  async clickGiftWrap(){
    await this.clickElement(this.giftWrapCheckbox);
  }

  async clickBillingSame(){
    await this.clickElement(this.billingSameCheckbox);
  }

  async acceptTerms(){
    await this.clickElement(this.termsCheckbox);
  }

  async clickPlaceOrder(){
    await this.clickElement(this.placeOrderButton);
  }

  async clickSignIn(){
    await this.clickElement(this.signInLink);
  }
}

export {CheckoutPage};

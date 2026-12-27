import { test, expect } from '@playwright/test';
import { Base } from './Base.js';

class CartPage extends Base{
  constructor(page){
    super(page);

    this.emptyMessage = page.locator('#cart-empty');
    this.lines = page.locator('#cart-lines .cart-line');
    this.lineNames = page.locator('.cart-line__name');
    this.lineTotals = page.locator('.cart-line__total');
    this.lineDetails = page.locator('.cart-line__details');
    this.quantityInput = page.locator('#quantity-0');
    this.increaseButton = page.locator('.cart-line:first-child .stepper__button:last-child');
    this.decreaseButton = page.locator('.cart-line:first-child .stepper__button:first-child');
    this.removeButton = page.locator('.cart-line:first-child .cart-line__remove');
    this.promoInput = page.locator('#promo');
    this.applyButton = page.locator('#promo-form button[type="submit"]');
    this.promoMessage = page.locator('#promo-message');
    this.subtotal = page.locator('#cart-subtotal');
    this.discountRow = page.locator('#cart-discount-row');
    this.discount = page.locator('#cart-discount');
    this.total = page.locator('#cart-total');
    this.checkoutLink = page.locator('a[href="checkout.html"]');
  }

  async applyPromo(code) {
    await this.promoInput.fill(code);
    await this.clickElement(this.applyButton);
  }

  async clickIncrease(){
    await this.clickElement(this.increaseButton);
  }

  async clickDecrease(){
    await this.clickElement(this.decreaseButton);
  }

  async clickRemove(){
    await this.clickElement(this.removeButton);
  }

  async clickCheckout(){
    await this.clickElement(this.checkoutLink);
  }
}

export {CartPage};

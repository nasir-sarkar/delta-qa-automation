import { test, expect } from '@playwright/test';
import { Base } from './Base.js';

class ConfirmationPage extends Base{
  constructor(page){
    super(page);

    this.title = page.locator('#order-title');
    this.orderNumber = page.locator('#order-number');
    this.email = page.locator('#order-email');
    this.items = page.locator('#order-items .summary__item');
    this.discount = page.locator('#order-discount');
    this.shipping = page.locator('#order-shipping');
    this.total = page.locator('#order-total');
    this.delivery = page.locator('#order-delivery');
    this.address = page.locator('#order-address');
    this.payment = page.locator('#order-payment');
    this.billing = page.locator('#order-billing');
    this.giftMessage = page.locator('#order-gift-message');
    this.noOrder = page.locator('#no-order');
  }


}

export {ConfirmationPage};

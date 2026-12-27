import { test, expect } from '@playwright/test';
import { Base } from './Base.js';

class ProductPage extends Base{
  constructor(page){
    super(page);

    this.name = page.locator('#product-name');
    this.subtitle = page.locator('#product-subtitle');
    this.price = page.locator('#product-price');
    this.rating = page.locator('#product-rating');
    this.breadcrumb = page.locator('#crumb-product');
    this.colorShown = page.locator('#color-shown');
    this.sizeError = page.locator('#size-error');
    this.quantityInput = page.locator('#quantity');
    this.increaseButton = page.locator('#quantity-slot button:last-child');
    this.decreaseButton = page.locator('#quantity-slot button:first-child');
    this.addToCartButton = page.locator('#add-to-cart');
    this.addedMessage = page.locator('#added .added__text');
    this.viewCartLink = page.locator('#added a');
    this.saveButton = page.locator('#favourite');
    this.specsButton = page.locator('#specs-button');
    this.specs = page.locator('#specs');
    this.deliveryButton = page.locator('#delivery-button');
    this.deliveryPanel = page.locator('#delivery');
    this.notFoundTitle = page.locator('#product h1');
    this.backToShopLink = page.locator('#product a[href="index.html"]');
    this.cartCount = page.locator('[data-cart-count]');
  }

  async selectColor(color) {
    await this.clickElement(this.page.locator(`.swatch:has(input[value="${color}"])`));
  }

  async selectSize(size) {
    await this.clickElement(this.page.locator(`.size:has(input[value="${size}"])`));
  }

  sizeInput(size) {
    return this.page.locator(`input[name="size"][value="${size}"]`);
  }

  async fillQuantity(quantity) {
    await this.quantityInput.fill(quantity);
    await this.quantityInput.press('Tab');
  }

  async clickIncrease(){
    await this.clickElement(this.increaseButton);
  }

  async clickDecrease(){
    await this.clickElement(this.decreaseButton);
  }

  async clickAddToCart(){
    await this.clickElement(this.addToCartButton);
  }

  async clickViewCart(){
    await this.clickElement(this.viewCartLink);
  }

  async clickSave(){
    await this.clickElement(this.saveButton);
  }

  async clickSpecs(){
    await this.clickElement(this.specsButton);
  }

  async clickDelivery(){
    await this.clickElement(this.deliveryButton);
  }

  async clickBackToShop(){
    await this.clickElement(this.backToShopLink);
  }
}

export {ProductPage};

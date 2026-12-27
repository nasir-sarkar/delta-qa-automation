import { test, expect } from '@playwright/test';
import { Base } from './Base.js';

class HomePage extends Base{
  constructor(page){
    super(page);

    this.title = page.locator('#listing-title');
    this.searchInput = page.locator('#search');
    this.searchStatus = page.locator('#search-status');
    this.showAllButton = page.locator('#search-clear');
    this.productCards = page.locator('#product-grid .product-card');
    this.productNames = page.locator('#product-grid .product-card__name');
    this.productPrices = page.locator('#product-grid .product-card__price');
  }

  async searchProduct(text) {
    await this.searchInput.fill(text);
    await this.searchInput.press('Enter');
  }

  async clickFilter(value) {
    await this.clickElement(this.page.locator(`#filters input[value="${value}"]`));
  }

  async openProduct(id) {
    await this.clickElement(this.page.locator(`#product-grid a[href="product.html?id=${id}"]`));
  }

  async clickShowAll(){
    await this.clickElement(this.showAllButton);
  }
}

export {HomePage};

import { test, expect } from '@playwright/test';
import { Base } from './Base.js';

class DealsPage extends Base{
  constructor(page){
    super(page);

    this.bar = page.locator('#deals-bar');
    this.offer = page.locator('#offer');
    this.noThanksButton = page.locator('#offer button[value="close"]');
    this.shopButton = page.locator('#offer button[value="shop"]');
    this.livePauseButton = page.locator('#live-pause');
    this.allDealsTitle = page.locator('#all-deals-title');
    this.featuredButton = page.locator('#featured-add');
    this.featuredMessage = page.locator('#featured-added');
    this.carouselToggle = page.locator('#carousel-pause');
    this.previousButton = page.locator('#carousel-previous');
    this.nextButton = page.locator('#carousel-next');
    this.currentSlide = page.locator('.carousel__slide--current .carousel__name');
    this.picksTitle = page.locator('#picks-title');
    this.pickNames = page.locator('#picks .product-card__name');
    this.deliveryButton = page.locator('#delivery-check');
    this.deliveryResult = page.locator('#delivery-result');
    this.reviewsButton = page.locator('#reviews-show');
    this.reviewsError = page.locator('#reviews-error');
    this.reviews = page.locator('#reviews-list .review');
    this.dealCards = page.locator('#deals-grid .product-card__link');
    this.dealsStatus = page.locator('#deals-status');
    this.dealsEnd = page.locator('#deals-end');
    this.elsewhereTitle = page.locator('#elsewhere-title');
    this.cartCount = page.locator('[data-cart-count]');
  }

  async closeOffer(){
    await this.clickElement(this.noThanksButton);
  }

  async clickShopDeals(){
    await this.clickElement(this.shopButton);
  }

  async clickLivePause(){
    await this.clickElement(this.livePauseButton);
  }

  async clickFeaturedAdd(){
    await this.clickElement(this.featuredButton);
  }

  async clickPrevious(){
    await this.clickElement(this.previousButton);
  }

  async clickNext(){
    await this.clickElement(this.nextButton);
  }

  async clickDelivery(){
    await this.clickElement(this.deliveryButton);
  }

  async clickReviews(){
    await this.clickElement(this.reviewsButton);
  }

  async pressEscape() {
    await this.page.keyboard.press('Escape');
  }

  async scrollToBottomOfDeals() {
    await this.elsewhereTitle.scrollIntoViewIfNeeded();
  }
}

export {DealsPage};

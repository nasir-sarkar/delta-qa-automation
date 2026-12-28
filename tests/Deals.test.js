import { test, expect } from '@playwright/test';
import { DealsPage } from '../pages/DealsPage.js';

test.beforeEach(async ({ page }) => {

  const deals = new DealsPage(page);

  await deals.pageOpen(process.env.BASE_URL + 'deals.html');
});

test('Bar and offer window appear', async ({ page }) => {

  const deals = new DealsPage(page);

  await expect(deals.bar).toBeVisible();
  await expect(deals.offer).toBeVisible();

  await deals.closeOffer();

  await expect(deals.offer).toBeHidden();
});

test('Close offer window with Escape', async ({ page }) => {

  const deals = new DealsPage(page);

  await expect(deals.offer).toBeVisible();
  await deals.pressEscape();

  await expect(deals.offer).toBeHidden();
});

test('Shop the deals from offer window', async ({ page }) => {

  const deals = new DealsPage(page);

  await deals.clickShopDeals();

  await expect(deals.offer).toBeHidden();
  await expect(deals.allDealsTitle).toBeInViewport();
});

test('Pause the animation', async ({ page }) => {

  const deals = new DealsPage(page);

  await deals.closeOffer();
  await deals.clickLivePause();

  await expect(deals.livePauseButton).toHaveText('Play the animation');
});

test('Featured deal add to cart', async ({ page }) => {

  const deals = new DealsPage(page);

  await expect(deals.featuredButton).toBeDisabled();
  await deals.closeOffer();
  await expect(deals.featuredButton).toBeEnabled();
  await deals.clickFeaturedAdd();

  await expect(deals.featuredMessage).toHaveText('Added to your cart: Delta Fleece Hoodie (Heather Grey, M).');
  await expect(deals.cartCount).toHaveText('1');
  await expect(deals.featuredMessage).toBeHidden();
});

test('Carousel previous and next', async ({ page }) => {

  const deals = new DealsPage(page);

  await deals.closeOffer();
  await expect(deals.carouselToggle).toHaveText('Play', { timeout: 15000 });
  await expect(deals.currentSlide).toHaveText('Delta Retro Track Jacket');

  await deals.clickNext();
  await expect(deals.currentSlide).toHaveText('Delta Fleece Joggers');

  await deals.clickPrevious();
  await expect(deals.currentSlide).toHaveText('Delta Retro Track Jacket');
});

test('Popular products are replaced', async ({ page }) => {

  const deals = new DealsPage(page);

  await expect(deals.picksTitle).toHaveText('Picked for you');
  await expect(deals.pickNames).toHaveText(['Delta Fleece Tracksuit', 'Delta Wind Shell', 'Delta Street Puffer']);
});

test('Delivery check takes a long time', async ({ page }) => {

  const deals = new DealsPage(page);

  await deals.closeOffer();
  await deals.clickDelivery();

  await expect(deals.deliveryResult).toBeVisible({ timeout: 15000 });
});

test('Reviews fail first then load', async ({ page }) => {

  const deals = new DealsPage(page);

  await deals.closeOffer();
  await deals.clickReviews();

  await expect(deals.reviewsError).toHaveText('The reviews could not be loaded.');
  await expect(deals.reviewsButton).toHaveText('Try again');

  await deals.clickReviews();

  await expect(deals.reviews).toHaveCount(3);
});

test('All deals load on scroll', async ({ page }) => {

  const deals = new DealsPage(page);

  await deals.closeOffer();
  await expect(deals.dealCards).toHaveCount(6);

  await deals.scrollToBottomOfDeals();
  await expect(deals.dealCards).toHaveCount(12);

  await deals.scrollToBottomOfDeals();
  await expect(deals.dealCards).toHaveCount(14);
  await expect(deals.dealsStatus).toHaveText('14 of 14 deals shown.');
  await expect(deals.dealsEnd).toBeVisible();
});

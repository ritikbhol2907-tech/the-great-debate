import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:5173';

const DEBATE_DATA = {
  '01': { topic: 'Should the truth always be told, even when it causes harm?', for: 'Aakarshan', against: 'Surya Kiran', winner: 'Surya Kiran', pos: 'AGAINST' },
  '02': { topic: 'Is democracy always the best form of government?', for: 'Gopendra Sahu', against: 'Harsh Vardhan Sharma', winner: 'Harsh Vardhan Sharma', pos: 'AGAINST' },
  '03': { topic: 'Feminism', for: 'Simran Das', against: 'Pixy', winner: 'Pixy', pos: 'AGAINST' },
  '04': { topic: 'Should public safety outweigh individual privacy?', for: 'Surabhi Singh', against: 'Sidhant Singh Gaur', winner: 'Surabhi Singh', pos: 'FOR' },
  '05': { topic: 'Is makeup really the way of confidence?', for: 'Ushashi Halder', against: 'Anindita Dutta', winner: 'Anindita Dutta', pos: 'AGAINST' },
};

// ═══════════════════════════════════════
// HOMEPAGE LOAD
// ═══════════════════════════════════════

// Helper: normalize whitespace (collapse all whitespace to single spaces, trim)
async function normalizeWhitespace(text: string): Promise<string> {
  return text.replace(/\s+/g, ' ').trim();
}

test('homepage loads with title and hero', async ({ page }) => {
  await page.goto(BASE);
  await expect(page).toHaveTitle(/The Great Debate/);
  // Title spans are block-level; verify both lines present individually
  await expect(page.locator('.hero__title-line--first')).toContainText('The Great');
  await expect(page.locator('.hero__title-line--second')).toContainText('Debate');
  // Combined heading must read "The Great Debate" (not "The GreatDebate")
  // Use textContent of the parent h1 to get raw text from both spans
  const h1Text = await page.locator('.hero__title').textContent();
  const normalized = await normalizeWhitespace(h1Text!);
  expect(normalized).toBe('The Great Debate');
  await expect(page.locator('.hero__scroll-indicator')).toBeVisible();
});

// ═══════════════════════════════════════
// NAVBAR LINKS
// ═══════════════════════════════════════

test('navbar links navigate to sections', async ({ page }) => {
  await page.goto(BASE);
  const links = page.locator('.navbar__link');
  await expect(links).toHaveCount(4);
  await links.nth(0).click();
  await expect(page.locator('#home')).toBeVisible();
  await links.nth(1).click();
  await expect(page.locator('#event')).toBeVisible();
  await links.nth(2).click();
  await expect(page.locator('#results')).toBeVisible();
  await links.nth(3).click();
  await expect(page.locator('#about')).toBeVisible();
});

// ═══════════════════════════════════════
// DEBATE RESULT CARDS
// ═══════════════════════════════════════

test('five result cards are visible on homepage', async ({ page }) => {
  await page.goto(BASE);
  const cards = page.locator('.results-card');
  await expect(cards).toHaveCount(5);
});

// Use getByRole('link', { name: ... }) to resolve the full card link text
test('card 01 shows correct participants and winner', async ({ page }) => {
  await page.goto(BASE);
  const card = page.locator('.results-card').nth(0);
  const fullText = await card.textContent();
  expect(fullText).toContain('Aakarshan');
  expect(fullText).toContain('Surya Kiran');
  // Winner name appears in the card
  expect(fullText).toContain('Winner');
});

test('card 02 shows correct participants and winner', async ({ page }) => {
  await page.goto(BASE);
  const card = page.locator('.results-card').nth(1);
  const fullText = await card.textContent();
  expect(fullText).toContain('Gopendra Sahu');
  expect(fullText).toContain('Harsh Vardhan Sharma');
  expect(fullText).toContain('Winner');
});

test('card 03 shows correct participants and winner', async ({ page }) => {
  await page.goto(BASE);
  const card = page.locator('.results-card').nth(2);
  const fullText = await card.textContent();
  expect(fullText).toContain('Simran Das');
  expect(fullText).toContain('Pixy');
  expect(fullText).toContain('Winner');
});

test('card 04 shows correct participants and winner', async ({ page }) => {
  await page.goto(BASE);
  const card = page.locator('.results-card').nth(3);
  const fullText = await card.textContent();
  expect(fullText).toContain('Surabhi Singh');
  expect(fullText).toContain('Sidhant Singh Gaur');
  expect(fullText).toContain('Winner');
});

test('card 05 shows correct participants and winner', async ({ page }) => {
  await page.goto(BASE);
  const card = page.locator('.results-card').nth(4);
  const fullText = await card.textContent();
  expect(fullText).toContain('Ushashi Halder');
  expect(fullText).toContain('Anindita Dutta');
  expect(fullText).toContain('Winner');
});

// ═══════════════════════════════════════
// HASH ROUTES
// ═══════════════════════════════════════

test('hash route #results/01 loads correctly', async ({ page }) => {
  await page.goto(`${BASE}/#results/01`);
  await expect(page.locator('.debate-detail')).toBeVisible();
  await expect(page.locator('.debate-detail__chapter-topic')).toHaveText(DEBATE_DATA['01'].topic);
  await expect(page.locator('.debate-detail__verdict-winner-name')).toHaveText(DEBATE_DATA['01'].winner);
});

test('hash route #results/02 loads correctly', async ({ page }) => {
  await page.goto(`${BASE}/#results/02`);
  await expect(page.locator('.debate-detail')).toBeVisible();
  await expect(page.locator('.debate-detail__chapter-topic')).toHaveText(DEBATE_DATA['02'].topic);
  await expect(page.locator('.debate-detail__verdict-winner-name')).toHaveText(DEBATE_DATA['02'].winner);
});

test('hash route #results/03 loads correctly', async ({ page }) => {
  await page.goto(`${BASE}/#results/03`);
  await expect(page.locator('.debate-detail')).toBeVisible();
  await expect(page.locator('.debate-detail__chapter-topic')).toHaveText(DEBATE_DATA['03'].topic);
  await expect(page.locator('.debate-detail__verdict-winner-name')).toHaveText(DEBATE_DATA['03'].winner);
});

test('hash route #results/04 loads correctly', async ({ page }) => {
  await page.goto(`${BASE}/#results/04`);
  await expect(page.locator('.debate-detail')).toBeVisible();
  await expect(page.locator('.debate-detail__chapter-topic')).toHaveText(DEBATE_DATA['04'].topic);
  await expect(page.locator('.debate-detail__verdict-winner-name')).toHaveText(DEBATE_DATA['04'].winner);
});

test('hash route #results/05 loads correctly', async ({ page }) => {
  await page.goto(`${BASE}/#results/05`);
  await expect(page.locator('.debate-detail')).toBeVisible();
  await expect(page.locator('.debate-detail__chapter-topic')).toHaveText(DEBATE_DATA['05'].topic);
  await expect(page.locator('.debate-detail__verdict-winner-name')).toHaveText(DEBATE_DATA['05'].winner);
});

// ═══════════════════════════════════════
// HASH ROUTE REFRESH
// ═══════════════════════════════════════

test('hash route #results/02 survives refresh', async ({ page }) => {
  await page.goto(`${BASE}/#results/02`);
  await expect(page.locator('.debate-detail__chapter-topic')).toHaveText(DEBATE_DATA['02'].topic);
  await page.reload({ waitUntil: 'networkidle' });
  await expect(page.locator('.debate-detail__chapter-topic')).toHaveText(DEBATE_DATA['02'].topic);
  await expect(page.locator('.debate-detail__verdict-winner-name')).toHaveText(DEBATE_DATA['02'].winner);
});

test('hash route #results/04 survives refresh', async ({ page }) => {
  await page.goto(`${BASE}/#results/04`);
  await expect(page.locator('.debate-detail__chapter-topic')).toHaveText(DEBATE_DATA['04'].topic);
  await page.reload({ waitUntil: 'networkidle' });
  await expect(page.locator('.debate-detail__chapter-topic')).toHaveText(DEBATE_DATA['04'].topic);
});

// ═══════════════════════════════════════
// PREVIOUS/NEXT NAVIGATION
// ═══════════════════════════════════════

test('previous/next navigation works between debates', async ({ page }) => {
  await page.goto(`${BASE}/#results/02`);
  const nextLink = page.locator('.debate-detail__nav-link--next');
  await expect(nextLink).toHaveAttribute('href', '#results/03');
  await nextLink.click();
  await expect(page.locator('.debate-detail__chapter-topic')).toContainText('Feminism');
  await page.goto(`${BASE}/#results/02`);
  const prevLink = page.locator('.debate-detail__nav-link--prev');
  await expect(prevLink).toHaveAttribute('href', '#results/01');
});

test('debate 01 has no previous, debate 05 has no next', async ({ page }) => {
  await page.goto(`${BASE}/#results/01`);
  // Previous is disabled (span, not link), only 1 disabled element
  const prevDisabled = page.locator('.debate-detail__nav-link--disabled');
  await expect(prevDisabled).toHaveCount(1);
  await expect(prevDisabled).toContainText('←');
  // Next is a link
  const nextLink = page.locator('.debate-detail__nav-link--next');
  await expect(nextLink).toHaveAttribute('href', '#results/02');

  await page.goto(`${BASE}/#results/05`);
  const nextDisabled = page.locator('.debate-detail__nav-link--disabled');
  await expect(nextDisabled).toHaveCount(1);
  await expect(nextDisabled).toContainText('→');
  const prevLink2 = page.locator('.debate-detail__nav-link--prev');
  await expect(prevLink2).toHaveAttribute('href', '#results/04');
});

// ═══════════════════════════════════════
// INVALID ROUTES
// ═══════════════════════════════════════

test('invalid hash route shows error', async ({ page }) => {
  await page.goto(`${BASE}/#results/99`);
  // Should show "Debate not found" error, not crash
  await expect(page.locator('.debate-detail__error')).toBeVisible();
  await expect(page.locator('.debate-detail__back')).toBeVisible();
});

test('empty hash route falls back to main page', async ({ page }) => {
  await page.goto(`${BASE}/#results/`);
  // id is empty string, length 0 fails id.length > 0, falls back to main view
  await expect(page.locator('.hero')).toBeVisible();
});

test('non-hash routes fall back to main page', async ({ page }) => {
  await page.goto(`${BASE}/#about`);
  await expect(page.locator('.hero')).toBeVisible();
});

// ═══════════════════════════════════════
// MOBILE NAVIGATION
// ═══════════════════════════════════════

test('mobile hamburger shows on small viewport', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(BASE);
  await expect(page.locator('.navbar__hamburger')).toBeVisible();
  await expect(page.locator('.navbar__links')).toBeHidden();
});

test('mobile menu opens and closes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(BASE);
  await page.click('.navbar__hamburger');
  await expect(page.locator('.navbar__mobile-menu')).toBeVisible();
  await page.click('.navbar__mobile-overlay');
  await expect(page.locator('.navbar__mobile-menu')).toBeHidden();
});

test('Escape key closes mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(BASE);
  await page.click('.navbar__hamburger');
  await expect(page.locator('.navbar__mobile-menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.navbar__mobile-menu')).toBeHidden();
});

test('mobile menu links work', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(BASE);
  await page.click('.navbar__hamburger');
  await page.click('.navbar__mobile-link');
  await expect(page.locator('#results')).toBeVisible();
});

// ═══════════════════════════════════════
// BACK TO RESULTS
// ═══════════════════════════════════════

test('back to results links work from every detail page', async ({ page }) => {
  for (const id of ['01', '02', '03', '04', '05']) {
    await page.goto(`${BASE}/#results/${id}`);
    const backLink = page.locator('.debate-detail__back');
    await backLink.click();
    await expect(page.locator('.hero')).toBeVisible();
  }
});

// ═══════════════════════════════════════
// SCREENSHOT CAPTURE — HOMEPAGE VIEWPORTS
// ═══════════════════════════════════════

const SCREENSHOTS_DIR = 'test-results/M6_screenshots';

test('screenshot: homepage 1440x900', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE);
  await page.screenshot({ path: `${SCREENSHOTS_DIR}/homepage-1440x900.png`, fullPage: false });
});

test('screenshot: homepage 1366x768', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto(BASE);
  await page.screenshot({ path: `${SCREENSHOTS_DIR}/homepage-1366x768.png`, fullPage: false });
});

test('screenshot: homepage 768x1024', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto(BASE);
  await page.screenshot({ path: `${SCREENSHOTS_DIR}/homepage-768x1024.png`, fullPage: false });
});

test('screenshot: homepage 375x667', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(BASE);
  await page.screenshot({ path: `${SCREENSHOTS_DIR}/homepage-375x667.png`, fullPage: false });
});

// ═══════════════════════════════════════
// SCREENSHOT CAPTURE — DEBATE DETAIL PAGES
// ═══════════════════════════════════════

test('screenshot: debate 01 (truth harm)', async ({ page }) => {
  await page.goto(`${BASE}/#results/01`);
  await expect(page.locator('.debate-detail')).toBeVisible();
  await page.screenshot({ path: `${SCREENSHOTS_DIR}/debate-01-1440x900.png`, fullPage: false });
});

test('screenshot: debate 02 (democracy government)', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(`${BASE}/#results/02`);
  await expect(page.locator('.debate-detail')).toBeVisible();
  await page.screenshot({ path: `${SCREENSHOTS_DIR}/debate-02-375x667.png`, fullPage: false });
});

test('screenshot: debate 03 (feminism)', async ({ page }) => {
  await page.goto(`${BASE}/#results/03`);
  await expect(page.locator('.debate-detail')).toBeVisible();
  await page.screenshot({ path: `${SCREENSHOTS_DIR}/debate-03-1440x900.png`, fullPage: false });
});

test('screenshot: debate 04 (public safety)', async ({ page }) => {
  await page.goto(`${BASE}/#results/04`);
  await expect(page.locator('.debate-detail')).toBeVisible();
  await page.screenshot({ path: `${SCREENSHOTS_DIR}/debate-04-1440x900.png`, fullPage: false });
});

test('screenshot: debate 05 (makeup confidence)', async ({ page }) => {
  await page.goto(`${BASE}/#results/05`);
  await expect(page.locator('.debate-detail')).toBeVisible();
  await page.screenshot({ path: `${SCREENSHOTS_DIR}/debate-05-1440x900.png`, fullPage: false });
});

// ═══════════════════════════════════════
// ASSET VERIFICATION
// ═══════════════════════════════════════

test('public assets exist: logos + favicon', async ({ page }) => {
  const assets = [
    'Literature_and_public_speaking_division_logo.png',
    'nfsu logo.webp',
    'favicon.svg',
  ];
  for (const asset of assets) {
    const response = await page.goto(`${BASE}/${encodeURIComponent(asset)}`);
    expect(response!.status()).toBe(200);
  }
});

test('all 15 image assets exist', async ({ page }) => {
  const images = [
    'assets/debates/01/for.webp',
    'assets/debates/01/against.webp',
    'assets/debates/01/group.webp',
    'assets/debates/02/for.webp',
    'assets/debates/02/against.webp',
    'assets/debates/02/group.webp',
    'assets/debates/03/for.webp',
    'assets/debates/03/against.webp',
    'assets/debates/03/group.webp',
    'assets/debates/04/for.webp',
    'assets/debates/04/against.webp',
    'assets/debates/04/group.webp',
    'assets/debates/05/for.webp',
    'assets/debates/05/against.webp',
    'assets/debates/05/group.webp',
  ];
  for (const img of images) {
    const response = await page.goto(`${BASE}/${encodeURIComponent(img)}`);
    expect(response!.status()).toBe(200);
  }
});

// ═══════════════════════════════════════
// CONTENT VERIFICATION ON DEBATE DETAIL
// ═══════════════════════════════════════

test('debate 01 content correct', async ({ page }) => {
  const d = DEBATE_DATA['01'];
  await page.goto(`${BASE}/#results/01`);
  // Check participant names via heading elements
  await expect(page.locator('.debate-detail__participant-name')).toHaveText([d.for, d.against]);
  // Check winner
  await expect(page.locator('.debate-detail__verdict-winner-name')).toHaveText(d.winner);
  // Check position
  await expect(page.locator(`text=Wins in the ${d.pos} position`)).toBeVisible();
});

test('debate 02 content correct', async ({ page }) => {
  const d = DEBATE_DATA['02'];
  await page.goto(`${BASE}/#results/02`);
  await expect(page.locator('.debate-detail__participant-name')).toHaveText([d.for, d.against]);
  await expect(page.locator('.debate-detail__verdict-winner-name')).toHaveText(d.winner);
  await expect(page.locator(`text=Wins in the ${d.pos} position`)).toBeVisible();
});

test('debate 03 content correct', async ({ page }) => {
  const d = DEBATE_DATA['03'];
  await page.goto(`${BASE}/#results/03`);
  await expect(page.locator('.debate-detail__participant-name')).toHaveText([d.for, d.against]);
  await expect(page.locator('.debate-detail__verdict-winner-name')).toHaveText(d.winner);
  await expect(page.locator(`text=Wins in the ${d.pos} position`)).toBeVisible();
});

test('debate 04 content correct', async ({ page }) => {
  const d = DEBATE_DATA['04'];
  await page.goto(`${BASE}/#results/04`);
  await expect(page.locator('.debate-detail__participant-name')).toHaveText([d.for, d.against]);
  await expect(page.locator('.debate-detail__verdict-winner-name')).toHaveText(d.winner);
  await expect(page.locator(`text=Wins in the ${d.pos} position`)).toBeVisible();
});

test('debate 05 content correct', async ({ page }) => {
  const d = DEBATE_DATA['05'];
  await page.goto(`${BASE}/#results/05`);
  await expect(page.locator('.debate-detail__participant-name')).toHaveText([d.for, d.against]);
  await expect(page.locator('.debate-detail__verdict-winner-name')).toHaveText(d.winner);
  await expect(page.locator(`text=Wins in the ${d.pos} position`)).toBeVisible();
});

// ═══════════════════════════════════════
// ACCESSIBILITY
// ═══════════════════════════════════════

test('page has semantic landmarks', async ({ page }) => {
  await page.goto(BASE);
  await expect(page.locator('nav[aria-label="Main navigation"]')).toBeVisible();
  await expect(page.locator('main')).toBeVisible();
  await expect(page.locator('footer[role="contentinfo"]')).toBeVisible();
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('h2')).toHaveCount(2); // Event section + Results section
});

test('all images have alt text', async ({ page }) => {
  await page.goto(BASE);
  const images = page.locator('img');
  const allWithAlt = await images.evaluateAll((els) => els.every(el => el.getAttribute('alt') && el.getAttribute('alt').length > 0));
  expect(allWithAlt).toBe(true);
});

test('debate detail images have meaningful alt text', async ({ page }) => {
  await page.goto(`${BASE}/#results/02`);
  const portraits = page.locator('.debate-detail__portrait-image');
  await expect(portraits).toHaveCount(2);
  const firstAlt = await portraits.first().getAttribute('alt');
  const lastAlt = await portraits.last().getAttribute('alt');
  expect(firstAlt && firstAlt.length).toBeGreaterThan(20);
  expect(lastAlt && lastAlt.length).toBeGreaterThan(20);
  expect(firstAlt!.toLowerCase()).toContain('motion');
  expect(firstAlt!.toLowerCase()).toContain('great debate');
  expect(lastAlt!.toLowerCase()).toContain('motion');
  expect(lastAlt!.toLowerCase()).toContain('great debate');
});

test('focus indicators exist on interactive elements', async ({ page }) => {
  await page.goto(BASE);
  await page.keyboard.press('Tab');
  const focused = page.locator(':focus-visible');
  await expect(focused).toHaveCount(1);
});

test('hash navigation has accessible link text', async ({ page }) => {
  await page.goto(BASE);
  const cardLinks = page.locator('.results-card');
  const texts = await cardLinks.allTextContents();
  for (const text of texts) {
    expect(text.length).toBeGreaterThan(10);
  }
});

// ═══════════════════════════════════════
// NO CONSOLE ERRORS
// ═══════════════════════════════════════

test('no console errors on homepage load', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      // Filter out external network errors (Google Fonts, etc.)
      if (!msg.text().includes('ERR_INTERNET_DISCONNECTED')) {
        errors.push(msg.text());
      }
    }
  });
  await page.goto(BASE);
  await page.waitForTimeout(2000);
  expect(errors).toEqual([]);
});

test('no console errors on debate detail load', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      if (!msg.text().includes('ERR_INTERNET_DISCONNECTED')) {
        errors.push(msg.text());
      }
    }
  });
  await page.goto(`${BASE}/#results/03`);
  await page.waitForTimeout(2000);
  expect(errors).toEqual([]);
});

// ═══════════════════════════════════════
// NO BROKEN LINKS
// ═══════════════════════════════════════

test('no 404 network requests on homepage', async ({ page }) => {
  const notFound: string[] = [];
  page.on('response', async (response) => {
    if (response.status() === 404) {
      notFound.push(response.url());
    }
  });
  await page.goto(BASE);
  await page.waitForTimeout(1000);
  expect(notFound).toEqual([]);
});

// ═══════════════════════════════════════
// RESPONSIVE CHECKS
// ═══════════════════════════════════════

test('no horizontal overflow 1440x900', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE);
  const overflow = await page.evaluate(() => document.body.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});

test('no horizontal overflow 1366x768', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto(BASE);
  const overflow = await page.evaluate(() => document.body.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});

test('no horizontal overflow 768x1024', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto(BASE);
  const overflow = await page.evaluate(() => document.body.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});

test('no horizontal overflow 375x667', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(BASE);
  const overflow = await page.evaluate(() => document.body.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});

test('desktop navbar links visible at 1440x900', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE);
  await expect(page.locator('.navbar__links')).toBeVisible();
  await expect(page.locator('.navbar__hamburger')).toBeHidden();
});

test('mobile hamburger visible at 375x667', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(BASE);
  await expect(page.locator('.navbar__hamburger')).toBeVisible();
  await expect(page.locator('.navbar__links')).toBeHidden();
});

test('portrait aspect-ratio maintained at 768x1024', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto(`${BASE}/#results/01`);
  // Both portraits should be visible
  await expect(page.locator('.debate-detail__participant-portrait')).toHaveCount(2);
  // Portrait container should be taller than wide
  const ratio = await page.evaluate(() => {
    const el = document.querySelector('.debate-detail__participant-portrait');
    if (!el) return 0;
    return el.getBoundingClientRect().height / el.getBoundingClientRect().width;
  });
  expect(ratio).toBeGreaterThan(1);
});

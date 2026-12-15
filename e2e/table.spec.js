const {test, expect} = require('@playwright/test');

const value = page => page.getByTestId('selection').evaluate(el => JSON.parse(el.textContent));
const panel = page => page.locator('.nmst-panel');
const rows = page => panel(page).locator('tr.nmst-row');
const trigger = page => page.locator('.nmst-trigger');

test.beforeEach(async ({page}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', msg => { if (msg.type() === 'error') { errors.push(msg.text()); } });
  page.runtimeErrors = errors;
  await page.goto('/');
  await expect.poll(() => value(page)).toEqual([3, 5, 7]);
});
test.afterEach(async ({page}) => { expect(page.runtimeErrors).toEqual([]); });

test('selection survives filtering and sorting, including off-screen IDs', async ({page}) => {
  await trigger(page).click();
  await expect(panel(page)).toHaveAttribute('role', 'dialog');
  await expect(rows(page)).toHaveCount(9);
  await panel(page).locator('input[data-column="address"]').fill('vEnIcE');
  await expect(rows(page)).toHaveCount(1);
  await rows(page).first().click();
  await panel(page).locator('input[data-column="address"]').clear();
  await expect(rows(page)).toHaveCount(9);
  await panel(page).locator('.nmst-sort[data-column="name"]').click();
  await expect(rows(page).first()).toHaveAttribute('data-id', '1');
  await expect(panel(page).locator('tr[aria-selected=true]')).toHaveCount(4);
  await page.keyboard.press('Escape');
  await expect(trigger(page)).toBeFocused();
  await expect.poll(() => value(page)).toEqual([3, 5, 7, 6]);
  await page.getByTestId('reset').click();
  await expect.poll(() => value(page)).toEqual([3, 5, 7]);
});

test('keyboard navigation, search, empty state and focus containment', async ({page}) => {
  await trigger(page).press('ArrowDown');
  await expect(panel(page)).toBeVisible();
  await page.locator('.nmst-toggle-search').click();
  const input = page.locator('.nmst-search');
  await expect(input).toBeFocused();
  await input.fill('missing city');
  await expect(page.locator('.nmst-empty')).toBeVisible();
  await input.fill('washing');
  await expect(rows(page)).toHaveCount(1);
  await input.press('ArrowDown');
  await expect(rows(page).first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect.poll(() => value(page)).toEqual([3, 5, 7, 8]);
  await page.locator('.nmst-clear-search').click();
  await expect(rows(page)).toHaveCount(9);
  await page.keyboard.press('Tab');
  await expect.poll(() => panel(page).evaluate(el => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(panel(page)).toHaveCount(0);
  await expect(trigger(page)).toBeFocused();
});

test('single selection and null on a narrow viewport', async ({page}) => {
  await page.setViewportSize({width: 375, height: 720});
  await page.getByTestId('multiple').uncheck();
  await trigger(page).click();
  const bounds = await panel(page).boundingBox();
  expect(bounds.x).toBeGreaterThanOrEqual(-1);
  expect(bounds.width + bounds.x).toBeLessThanOrEqual(376);
  await rows(page).filter({hasText: 'Venice'}).click();
  await expect.poll(() => value(page)).toBe(6);
  await expect(panel(page)).toHaveCount(0);
  await trigger(page).click();
  await rows(page).filter({hasText: 'No value selected'}).click();
  await expect.poll(() => value(page)).toBeNull();
});

for (const size of [100, 1000, 10000]) {
  test('renders, scrolls and filters ' + size + ' records', async ({page}) => {
    await page.getByTestId('rows').fill(String(size - 9));
    const start = Date.now();
    await trigger(page).click();
    await expect(rows(page)).toHaveCount(size, {timeout: 45000});
    const scroller = panel(page).locator('.nmst-scroll');
    await scroller.evaluate(el => { el.scrollTop = el.scrollHeight; });
    await expect(rows(page).last()).toBeInViewport();
    await expect(panel(page).locator('th[data-column="id"] input')).toBeInViewport();
    await panel(page).locator('input[data-column="id"]').fill(String(size));
    await expect(rows(page)).toHaveCount(1, {timeout: 30000});
    await expect(rows(page).first()).toHaveAttribute('data-id', String(size));
    console.log(size, 'rows, render + filter (ms)', Date.now() - start);
    await expect.poll(() => value(page)).toEqual([3, 5, 7]);
  });
}

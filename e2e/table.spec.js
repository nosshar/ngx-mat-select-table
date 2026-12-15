const {test, expect} = require('@playwright/test');

const value = page => page.getByTestId('selection').evaluate(el => JSON.parse(el.textContent));
const trigger = page => page.locator('ngx-mat-select-table mat-select');
const rows = page => page.locator('.mat-select-panel tr[mat-row]');

test.beforeEach(async ({page}) => {
  page.errors = [];
  page.on('pageerror', error => page.errors.push(error.message));
  await page.goto('/');
  await expect.poll(() => value(page)).toEqual([3, 5, 7]);
});
test.afterEach(({page}) => { expect(page.errors).toEqual([]); });

test('retains the three hidden values when selecting a filtered record', async ({page}) => {
  await trigger(page).click();
  const address = page.locator('.mat-select-panel input[placeholder="Address"]');
  await address.fill('Venice');
  await expect(rows(page)).toHaveCount(1);
  await rows(page).first().getByText('Venice').click();
  await address.clear();
  await expect(rows(page)).toHaveCount(9);
  await page.keyboard.press('Escape');
  await expect.poll(async () => (await value(page)).sort()).toEqual([3, 5, 6, 7]);
});

test('switches to single selection and selects the null option', async ({page}) => {
  await page.getByTestId('multiple').locator('label').click();
  await expect.poll(() => value(page)).toBeNull();
  await trigger(page).click();
  await page.getByText('Venice', {exact: true}).click();
  await expect.poll(() => value(page)).toBe(6);
  await trigger(page).click();
  await page.getByText('No value selected', {exact: true}).click();
  await expect.poll(() => value(page)).toBeNull();
});

test('opens from the keyboard on a small viewport', async ({page}) => {
  await page.setViewportSize({width: 375, height: 720});
  await trigger(page).press('Enter');
  await expect(rows(page)).toHaveCount(9);
  await expect(page.locator('.mat-select-panel')).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(trigger(page)).toBeFocused();
});

for (const size of [100, 1000, 10000]) {
  test('renders and filters ' + size + ' records', async ({page}) => {
    await page.getByTestId('rows').fill(String(size - 9));
    const start = Date.now();
    await trigger(page).click();
    await expect(rows(page)).toHaveCount(size, {timeout: 60000});
    await page.locator('.mat-select-panel input[placeholder="Identifier"]').fill(String(size));
    await expect(rows(page)).toHaveCount(1, {timeout: 30000});
    await expect(rows(page).first()).toContainText(String(size));
    console.log(size, 'rows, render + filter (ms)', Date.now() - start);
  });
}

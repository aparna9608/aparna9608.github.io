
import { test, expect } from '@playwright/test';

const viewports = [
  { name: 'Mobile', width: 375, height: 812 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Desktop', width: 1440, height: 900 }
];

for (const viewport of viewports) {
  test(`${viewport.name} layout should not have horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height
    });

    await page.goto('/');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth
    }));

    expect(
      dimensions.documentWidth,
      `Horizontal overflow at ${viewport.width}px`
    ).toBeLessThanOrEqual(dimensions.viewportWidth);

    await expect(page.locator('#main-content')).toBeVisible();
    await expect(page.locator('#blog')).toBeVisible();
  });
}

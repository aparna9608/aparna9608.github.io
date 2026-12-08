
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Portfolio Accessibility Audit', () => {
  test('homepage should have no automatically detectable accessibility violations', async ({ page }) => {
    await page.goto('/');

    const accessibilityScan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(
      accessibilityScan.violations,
      JSON.stringify(accessibilityScan.violations, null, 2)
    ).toEqual([]);
  });

  test('blog article should have no automatically detectable accessibility violations', async ({ page }) => {
    await page.goto('/#blog/automation-engineer-to-fde');

    const accessibilityScan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(
      accessibilityScan.violations,
      JSON.stringify(accessibilityScan.violations, null, 2)
    ).toEqual([]);
  });
});

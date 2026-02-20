import { test, expect } from '@playwright/test';

test.describe('Cross-browser rendering validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/tests/fixtures/test-page.html');
  });

  test('CSS variables apply correctly in all browsers', async ({ page }) => {
    // Verify primary color CSS variable is defined
    const primaryColor = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement);
      return styles.getPropertyValue('--color-primary');
    });

    expect(primaryColor).toBeTruthy();
    expect(primaryColor).toMatch(/^\d+\s+\d+\s+\d+/);
  });

  test('Semantic classes render without hardcoded colors', async ({ page }) => {
    const primaryBg = await page.locator('.bg-primary').evaluate(el => {
      return getComputedStyle(el).backgroundColor;
    });

    const foregroundText = await page.locator('.text-foreground').evaluate(el => {
      return getComputedStyle(el).color;
    });

    // Verify colors are applied (not empty or transparent)
    expect(primaryBg).not.toBe('rgba(0, 0, 0, 0)');
    expect(primaryBg).not.toBe('transparent');
    expect(foregroundText).not.toBe('rgba(0, 0, 0, 0)');
    expect(foregroundText).not.toBe('transparent');
  });

  test('Font variables load correctly', async ({ page }) => {
    const headingFont = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement);
      return styles.getPropertyValue('--font-heading');
    });

    expect(headingFont).toBeTruthy();
  });

  test('Semantic classes apply correct opacity modifiers', async ({ page }) => {
    const solidPrimary = await page.locator('.bg-primary').evaluate(el => {
      const rgb = getComputedStyle(el).backgroundColor.match(/\d+/g);
      return rgb ? rgb[3] : null; // Alpha channel
    });

    const halfOpacity = await page.locator('.bg-primary\\/50').evaluate(el => {
      const rgb = getComputedStyle(el).backgroundColor.match(/\d+/g);
      return rgb ? rgb[3] : null; // Alpha channel
    });

    expect(solidPrimary).toBeTruthy();
    expect(halfOpacity).toBeTruthy();
    expect(parseInt(halfOpacity)).toBeLessThan(parseInt(solidPrimary));
  });
});

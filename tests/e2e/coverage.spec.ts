import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('result：图片失败后切换 image 恢复显示', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-result');
  const result = scope.locator('.u-result');
  await expect(result).toHaveCount(1);
  await expect(result.locator('.u-result__image')).toHaveCount(0);
  await expect(result.locator('.u-result__icon')).toHaveCount(1);
  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-image-fallback', {
    selector: '#coverage-result .u-result',
    kind: 'before',
  });

  await scope.locator('#coverage-result-switch').click();
  const image = result.locator('.u-result__image');
  await expect(image).toHaveCount(1);
  await expect(image).toHaveAttribute('src', /^data:image\/svg\+xml/);
  await expect
    .poll(async () => image.evaluate((element) => (element as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  await expect(result.locator('.u-result__icon')).toHaveCount(0);
  await captureStep(page, testInfo, '02-image-recovered', {
    selector: '#coverage-result .u-result',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});

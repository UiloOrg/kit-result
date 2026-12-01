import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('result：六种状态、图片回退与动作区', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  await expect(basic.locator('.u-result')).toHaveCount(1);
  await expect(basic.getByRole('button', { name: '浏览市场' })).toBeVisible();
  await captureStep(page, testInfo, '01-basic');

  const features = page.locator('#features');
  await expect(features.locator('.u-result')).toHaveCount(6);
  await expect(features.locator('.u-result--info .u-result__icon--info')).toHaveCount(1);
  await expect(features.locator('.u-result--warning .u-result__icon--warning')).toHaveCount(1);
  await expect(features.locator('.u-result--error[role="alert"]')).toHaveCount(1);
  await expect(features.locator('.u-result--success[role="status"]')).toHaveCount(1);
  await captureStep(page, testInfo, '02-features');

  const visual = page.locator('#visual');
  await expect(visual.locator('.u-result')).toHaveCount(3);
  await expect(visual.locator('.u-result__image')).toHaveCount(1);
  await expect(visual.locator('.u-result__action-button--danger')).toHaveCount(1);
  await captureStep(page, testInfo, '03-visual');

  expect(errors).toEqual([]);
});

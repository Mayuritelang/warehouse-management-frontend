
import { test, expect } from '@playwright/test'

test('login page should load successfully', async ({ page }) => {
  await page.goto('/')

  await expect(
    page.getByText('WarehouseMS').first()
  ).toBeVisible()

  await expect(page.locator('input')).toHaveCount(2)
})

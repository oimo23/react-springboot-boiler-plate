import { expect, test } from '@playwright/test'

test('login then users search and paging with MSW', async ({ page }) => {
  await page.goto('/login')

  await expect(page).toHaveURL(/\/login$/)
  await page.getByRole('button', { name: 'Login' }).click()

  await expect(page).toHaveURL(/\/users$/)
  await expect(page.getByText('users/search')).toBeVisible()
  await expect(page.getByText('page 1/2 | total 3')).toBeVisible()

  await page.getByPlaceholder('Search by name').fill('ali')
  await page.getByRole('button', { name: 'Search' }).click()

  await expect(page.getByText('Alice Tanaka')).toBeVisible()
  await expect(page.getByText('page 1/1 | total 1')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Next' })).toBeDisabled()
})

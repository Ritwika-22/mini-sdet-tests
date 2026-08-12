import { test, expect } from '@playwright/test';
import { testUser } from './test-data';

test('user can create an account from the website', async ({ page }) => {
  await page.goto('http://127.0.0.1:8000/');

  await page.getByPlaceholder('Name').fill(testUser.name);
  await page.getByPlaceholder('Email').fill(testUser.email);

  await page.getByRole('button', { name: 'Create User' }).click();

  await expect(
    page.getByText('User created successfully!')
  ).toBeVisible();

  const users = page.locator('.user');

  await expect(users.last()).toContainText(testUser.name);
  await expect(users.last()).toContainText(testUser.email);
});

test('empty form shows validation message', async ({ page }) => {
  await page.goto('http://127.0.0.1:8000/');

  await page.getByRole('button', { name: 'Create User' }).click();

  await expect(
    page.getByText('Please enter both name and email.')
  ).toBeVisible();
});
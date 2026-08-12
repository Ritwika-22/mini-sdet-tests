import { test, expect } from '@playwright/test';
import { testUser, invalidUser } from './test-data';

test('create a new user', async ({ request }) => {
  const response = await request.post('http://127.0.0.1:8000/users', {
    data: testUser
  });

  expect(response.status()).toBe(200);

  const user = await response.json();

  expect(user.name).toBe(testUser.name);
  expect(user.email).toBe(testUser.email);
  expect(user.id).toBeDefined();
});

test('get non-existent user returns 404', async ({ request }) => {
  const response = await request.get('http://127.0.0.1:8000/users/999');

  expect(response.status()).toBe(404);

  const body = await response.json();

  expect(body.detail).toBe('User not found');
});

test('invalid user data returns 422', async ({ request }) => {
  const response = await request.post('http://127.0.0.1:8000/users', {
    data: invalidUser
  });

  expect(response.status()).toBe(422);
});
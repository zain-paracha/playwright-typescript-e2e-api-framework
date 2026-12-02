import { test, expect } from '@playwright/test';

const BASE_API_URL = 'https://jsonplaceholder.typicode.com';

test.describe('REST API Automation Suite', () => {
  test('GET /posts/1 - should return valid post payload and 200 status', async ({ request }) => {
    const response = await request.get(${BASE_API_URL}/posts/1);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toMatchObject({
      id: 1,
      userId: 1,
    });
    expect(typeof body.title).toBe('string');
  });

  test('POST /posts - should create a new resource and return 201 status', async ({ request }) => {
    const payload = {
      title: 'Playwright API Automation',
      body: 'End-to-end schema and contract validation',
      userId: 101,
    };

    const response = await request.post(${BASE_API_URL}/posts, { data: payload });
    expect(response.status()).toBe(201);

    const created = await response.json();
    expect(created.title).toBe(payload.title);
    expect(created.userId).toBe(payload.userId);
  });
});

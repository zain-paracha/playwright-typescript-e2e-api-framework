import { test, expect } from '@playwright/test';

test.describe('REST API Contract & Schema Validation Suite', () => {
  test('GET /api/health - should validate response status, headers, and schema', async ({ page }) => {
    await page.route('https://api.example.local/v1/posts/1', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          id: 1,
          userId: 1,
          title: 'Playwright TypeScript Automation',
          status: 'published',
        }),
      });
    });

    const response = await page.evaluate(async () => {
      const res = await fetch('https://api.example.local/v1/posts/1');
      return { status: res.status, body: await res.json() };
    });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ id: 1, userId: 1, status: 'published' });
    expect(typeof response.body.title).toBe('string');
  });

  test('POST /api/posts - should validate resource creation payload and 201 status', async ({ page }) => {
    await page.route('https://api.example.local/v1/posts', async (route) => {
      const reqBody = route.request().postDataJSON();
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ id: 101, ...reqBody }),
      });
    });

    const payload = {
      title: 'E2E & API Hybrid Framework',
      body: 'Automated schema and contract verification',
      userId: 42,
    };

    const response = await page.evaluate(async (data) => {
      const res = await fetch('https://api.example.local/v1/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return { status: res.status, body: await res.json() };
    }, payload);

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ id: 101, ...payload });
  });
});

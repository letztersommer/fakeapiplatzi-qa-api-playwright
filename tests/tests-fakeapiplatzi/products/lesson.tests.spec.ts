import { test, expect } from '@playwright/test';

//* Test#1 Get All Products
test('TC01: Get all products - should return an object with all the existing products', async ({ request }) => {
  const response = await request.get(
    'products',
  );

  const json = await response.json();

  //! ASSERT
  expect.soft(response.status()).toBe(200);
  expect.soft(json[0]).toHaveProperty('title');
  expect(response.statusText()).toBe('OK');
  expect(response.headers()['content-type']).toContain('application/json');

  // expect.poll(async ()=> {
  //   const responseGet = await request.get(
  //   'products',
  // );
  // return responseGet.status();
  // }).toBe(200);
  
  const responseBody = await response.json();
  expect(Array.isArray(responseBody)).toBe(true);
  expect(responseBody.length).toBeGreaterThan(0);
});




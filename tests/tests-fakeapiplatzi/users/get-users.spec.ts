import { test, expect, request } from '@playwright/test';


  //* Get all users
  test('GET all users - should return the array of all existing users', async ( {request} ) => {
    const response = await request.get(
      'users',
      {failOnStatusCode: true}
    );
    const responseBody = await response.json();

    await test.step('Verify response status and headers', async () => {
    expect(response.statusText()).toBe('OK');
    expect.soft(response.headers()['content-type']).toContain('application/json');
    expect.soft(response.headers()['access-control-allow-origin']).toContain('*');
    });

    await test.step('Response body is array, not empty', async () => {
    expect(Array.isArray(responseBody)).toBe(true);
    expect(responseBody.length).toBeGreaterThan(0);
    });

    await test.step('Response body has a correct structure', async () => {
      const expectedKeys = [
        'id',
        'email',
        'password',
        'name',
        'role',
        'avatar',
        'creationAt',
        'updatedAt'
      ];

      responseBody.forEach((user: any) => {
        expectedKeys.forEach((key) => {
          expect(user).toHaveProperty(key);
        });
      });
    });

    await test.step('User id is unique for each user', async () => {
      const userIDs = responseBody.map((user: any) => user.id);
      const duplicates = userIDs.filter((id: number , index: number) => userIDs.indexOf(id) !== index);
      console.log(duplicates);
      expect(duplicates).toEqual([]);
    });
  });

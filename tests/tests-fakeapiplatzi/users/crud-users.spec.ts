import { test, expect, request } from '@playwright/test';
/*
GET https://api.escuelajs.co/api/v1/users - ALL
GET https://api.escuelajs.co/api/v1/users/1 - byID
POST https://api.escuelajs.co/api/v1/users/ - CREATE

PUT https://api.escuelajs.co/api/v1/users/1 - UPDATE
{
  "email": "john@mail.com",
  "name": "Change name"
}
POST https://api.escuelajs.co/api/v1/users/is-available - check email
{
  "email": "john@mail.com"
}  */ 

let userId: number;

//* Create new user
test('Create new user - should create user with expected data', async ({request}) => {
    //Act
    const createResponse = await request.post(
        'users', {
            data: {
                name: 'NameUser_Jast67',
                email: `user_${Date.now()}@gmail.com`,
                password: '1234',
                avatar: 'https://picsum.photos/800'
                
            },
        });

    //Assert
    expect(createResponse.status()).toBe(201);

    const jsonCreate = await createResponse.json();
    userId = jsonCreate.id;
    console.log(userId);
})



  //* Get user by ID
  test('Get user by ID - should return the user with expected ID', async ({request}) => {
    const getResponse = await request.get(
      `users/${userId}`,
      {failOnStatusCode: true}
    );

    const jsonGet = await getResponse.json();

    expect(jsonGet.id).toBeTruthy();
    expect(jsonGet).toHaveProperty('id', userId);
  });
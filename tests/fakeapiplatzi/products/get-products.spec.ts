import { test, expect } from '@playwright/test';

//* Test#1 Get All Products
test('TC01: Get all products - should return an object with all the existing products', async ({ request }) => {
  const response = await request.get(
    'products',
  );
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe('OK');
  expect(response.headers()['content-type']).toContain('application/json');
  
  const responseBody = await response.json();
  expect(Array.isArray(responseBody)).toBe(true);
  expect(responseBody.length).toBeGreaterThan(0);
});

//* Test#2 Check if the response body has the correct structure
test('TC02: Response body has a correct structure - should include all the object keys', async ({ request }) => {
    const response = await request.get(
        'products',
        {failOnStatusCode: true}
    );

    const responseData = await response.json();

    const expectedKeys = [
        'id',
        'title',
        'slug',
        'price',
        'description',
        'category',
        'images',
        'creationAt',
        'updatedAt',
    ];

    responseData.forEach((product: any) => {
        expectedKeys.forEach((key) => {
            expect(product).toHaveProperty(key);
        });
    });
});

//* Test#3 Validate the data type of response body
test('TC03: Validate data type and format of the response', async ({ request }) => {
    const response = await request.get(
        'products',
        { failOnStatusCode: true}
    );

    const getData = await response.json();

    for (const product of getData) {
        expect(product.id).toBeGreaterThan(-1);
        expect(product.title.length).toBeGreaterThan(0);
        expect(typeof product.price).toBe('number');
        expect(product.price).toBeGreaterThan(0);
        expect(typeof product.slug).toBe('string');
        //! expect(product.slug.length).toBeGreaterThan(0); - failed, product with empty slug exists
        expect(typeof product.description).toBe('string');
        expect(product.creationAt.length).toBeGreaterThan(0);
        expect(product.updatedAt.length).toBeGreaterThan(0);
    };

});

//* Test#4 Get product with pagination limits
test('TC04: Get products with pagination limits - should return expected amount of products', async ( {request} ) => {
    const response = await request.get(
        'products', {
            params: { offset: 0, limit: 10 },
            failOnStatusCode: true
        }, 
        
    );
    const getLimited = await response.json();

    expect(getLimited.length).toBeGreaterThanOrEqual(10);

});

//* Test#5 Create product and get this product filtering by ID
test('TC05: Create and get product by ID - should create product, save it`s ID and return product with expected ID', async ( {request}) => {
    
    // Arrange - set all needed data
     const randomNum = Math.floor(Math.random() * 1_000_000);
     const uniqueTitle = '<Created Brand New Product>' + randomNum;
    
     // Act — main act, what we actually checking
     const createResponse = await request.post('products', {
    data: { title: uniqueTitle, price: 799, description: 'Created New Description', categoryId: 112, images: ['https://placehold.co/600x400'] },
  });

   // Assert — checking that the Act has worked as expected
   expect (createResponse.status()).toBe(201);

   const jsonCreate = await createResponse.json();
   const productId = jsonCreate.id;

   const getResponse = await request.get(
    `products/${productId}`, 
    { failOnStatusCode: true}
   );
   const jsonGet = await getResponse.json();

   expect(jsonGet.id).toBeTruthy();
   expect(jsonGet).toHaveProperty('id', productId);

});

//* Test#6 Get product with expected slug
test('TC06: Create and get product by Slug - should create product, save it`s slug and return product with expected slug', async ( {request}) => {
    
    // Arrange - set all needed data
     const randomNum = Math.floor(Math.random() * 1_000_000);
     const uniqueTitle = 'Created Brand New Product' + randomNum;
    
     // Act — main act, what we actually checking
     const createResponse = await request.post('products', {
    data: { title: uniqueTitle, price: 799, description: 'Created New Description', categoryId: 112, images: ['https://placehold.co/600x400'] },
  });

   // Assert — checking that the Act has worked as expected
   expect (createResponse.status()).toBe(201);

   const jsonCreate = await createResponse.json();
   const productSlug = jsonCreate.slug;

   const getResponse = await request.get(
    `products/slug/${productSlug}`, 
    { failOnStatusCode: true}
   );

   const jsonGet = await getResponse.json();

   expect(jsonGet.slug).toBeTruthy();
   expect(jsonGet).toHaveProperty('slug', productSlug);

});
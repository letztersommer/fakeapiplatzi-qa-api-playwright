import { test, expect } from '@playwright/test';

//* Create product and check created data with get by ID
test('TC01: Create and get product by ID - should create product, save it`s ID and return product with expected ID', async ( {request}) => {
    
    // Arrange - set all needed data
     const randomNum = Math.floor(Math.random() * 1_000_000);
     const uniqueTitle = '<Created Brand New Product>' + randomNum;
    
     // Act — main act, what we actually checking
     const createResponse = await request.post('products', {
    data: { title: uniqueTitle, price: 899, description: 'Created New Description Test Product', categoryId: 112, images: ['https://placehold.co/600x400'] },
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


//* Create product, update and check updated data with get by ID
test('TC02: Create and update product - should create product, update and check the updates with get by ID', async ( {request}) => {
    
    // Arrange - set all needed data
     const randomNum = Math.floor(Math.random() * 1_000_000);
     const uniqueTitle = '<Created Brand New Product>' + randomNum;
    
     // Act — main act, what we actually checking
     const createResponse = await request.post('products', {
    data: { title: uniqueTitle, price: 899, description: 'Created New Description Test Product', categoryId: 112, images: ['https://placehold.co/600x400'] },
  });

   expect (createResponse.status()).toBe(201);

   const jsonCreate = await createResponse.json();
   const productId = jsonCreate.id;

   // Updating product

   const updateResponse = await request.put(`products/${productId}`, {
    data: { title: uniqueTitle, price: 578, description: '<UPDATED> Description', categoryId: 112, images: ['https://placehold.co/600x400']},
   });

   expect (updateResponse.status()).toBe(200);
   
   //Assert part - make sure the updating works
   //Check the updated product

   const getResponse = await request.get(
    `products/${productId}`, 
    { failOnStatusCode: true}
   );
   const jsonGet = await getResponse.json();

   expect(jsonGet.id).toBeTruthy();
   expect(jsonGet).toHaveProperty('id', productId);
   expect(jsonGet).toHaveProperty('price', 578);
   expect(jsonGet.description).toContain('<UPDATED>');

});

//* Create product and delete it and check with get request that it was deleted
test('TC03: Create and delete product by ID - should create product, save it`s ID and delete this product', async ( {request}) => {
    
    // Arrange - set all needed data
     const randomNum = Math.floor(Math.random() * 1_000_000);
     const uniqueTitle = '<Created Brand New Product>' + randomNum;
    
     // Act — main act, what we actually checking
     const createResponse = await request.post('products', {
    data: { title: uniqueTitle, price: 799, description: 'Created New Description', categoryId: 112, images: ['https://placehold.co/600x400'] },
  });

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

   // Delete created product

   const deleteResponse = await request.delete(
    `products/${productId}`,
   );

   expect(deleteResponse.status()).toBe(200);

   const getDeletedResponse = await request.get(
    `products/${productId}`
   );

   expect(getDeletedResponse.status()).toBe(400);

});
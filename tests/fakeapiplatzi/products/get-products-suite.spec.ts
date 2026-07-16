import { test, expect, request } from '@playwright/test';

//TODO: add fake test for test.skip test.fail test.only?? practice 
//TODO: make new folder? and add tests for USERS endpoint
/*
- Патерн AAA (Arrange / Act / Assert)
- Теги у сигнатурі: { tag: ['@users', '@smoke'/'@regression'] }
- Кожен крок — у test.step з людською назвою
- Параметри/тіло — через params / data, не конкатенацією в URL
- У запиті лише шлях /api/v1/... — хост дає baseURL
- failOnStatusCode під сценарій (true для позитивних)
 - Схему Users тримаємо в app/json-schemas/users.ts і перевикористовуємо*/

let productId: number;
let uniqueTitle: string;
let productSlug: string;

function generateTitle() {
const randomNum = Math.floor(Math.random() * 1_000_000);
return '<Created Brand New Product>' + randomNum;
};


test.beforeEach(async ({ request }) => {

    uniqueTitle = generateTitle();

const createResponse = await request.post('products', {
    data: { 
        title: uniqueTitle, 
        price: 899, 
        description: 'Created New Description Test Product', 
        categoryId: 112, images: ['https://placehold.co/600x400'] },
  });

  expect (createResponse.status()).toBe(201);

  const jsonCreate = await createResponse.json();
  productId = jsonCreate.id;
  productSlug = jsonCreate.slug;
});


test.describe('GET products ', {tag: ['@getProduct', '@smoke', '@regression']}, () => {
//* Test#1 Get All Products
test('GET all - should return an object with all the existing products', async ({ request }) => {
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
test('Response validation - response body should include all the object keys', async ({ request }) => {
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

//* Test#3 Get product with expected ID
test('GET by ID - should return product with expected ID', async ( {request}) => {
   const getResponse = await request.get(
    `products/${productId}`, 
    { failOnStatusCode: true}
   );
   const jsonGet = await getResponse.json();

   expect(jsonGet.id).toBeTruthy();
   expect(jsonGet).toHaveProperty('id', productId);

});

//* Test#4 Get product by slug
test('GET by Slug - should return product with expected slug', async ( {request}) => {
   const getResponse = await request.get(
    `products/slug/${productSlug}`, 
    { failOnStatusCode: true}
   );

   const jsonGet = await getResponse.json();

   expect(jsonGet.slug).toBeTruthy();
   expect(jsonGet).toHaveProperty('slug', productSlug);

});
} );


// test('GET products with slug and ID - should return expected product', async ( {request} ) => {
//     await test.step('GET by ID', async () => {
//         const byIdResponse = await request.get(
//             `products/${productId}`,
//             {failOnStatusCode: true}
//         );
//         const jsonGetID = await byIdResponse.json();

//         expect(jsonGetID.id).toBeTruthy();
//         expect(jsonGetID).toHaveProperty('id', productId);
//     });
    
//     await test.step('GET by slug', async () => {
//         const bySlugResponse = await request.get(
//             `products/slug/${productSlug}`,
//             {failOnStatusCode: true}
//         );
//         const jsonGetSlug = await bySlugResponse.json();

//         expect(jsonGetSlug.slug).toBeTruthy();
//         expect(jsonGetSlug).toHaveProperty('slug', productSlug);

//     });
// });

test('GET products with slug and ID - should return expected product', {tag: '@steps'}, async ( {request} ) => {
    const jsonGetID =
    await test.step('GET product by ID', async () => {
        const byIdResponse = await request.get(
            `products/${productId}`,
            {failOnStatusCode: true}
        );
        const jsonGetID = await byIdResponse.json();
        return jsonGetID;

    });
    await test.step('Verify product ID', async () => {
        expect(jsonGetID.id).toBeTruthy();
        expect(jsonGetID).toHaveProperty('id', productId);
    });
    
    const jsonGetSlug = 
    await test.step('GET product by slug', async () => {
        const bySlugResponse = await request.get(
            `products/slug/${productSlug}`,
            {failOnStatusCode: true}
        );
        const jsonGetSlug = await bySlugResponse.json();
        return jsonGetSlug;
    });

    await test.step('Verify product slug', async () => {
        expect(jsonGetSlug.slug).toBeTruthy();
        expect(jsonGetSlug).toHaveProperty('slug', productSlug);
    });
})
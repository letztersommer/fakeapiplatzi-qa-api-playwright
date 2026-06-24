import { test, expect } from "@playwright/test";

test("get product should be successful", async ({ request }) => {
  //[GET] https://api.escuelajs.co/api/v1/products
  const response = await request.get(
    "https://api.escuelajs.co/api/v1/products",
  );
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
});

test("create new product", async ({ request }) => {
  await request.post("https://api.escuelajs.co/api/v1/products/", {
    data: {
      title: "New Product test 7799",
      price: 10,
      description: "A description",
      categoryId: 1,
      images: ["https://placehold.co/600x400"],
    },
  });
});

test("update product - should be successful", async ({ request }) => {
  const response = await request.post(
    "https://api.escuelajs.co/api/v1/products/",
    {
      data: {
        title: "New Product test 77999",
        price: 10,
        description: "A description",
        categoryId: 1,
        images: ["https://placehold.co/600x400"],
      },
    },
  );

  const json = await response.json();
  const productId = json.id;

  await request.put(`https://api.escuelajs.co/api/v1/products/${productId}`, {
    data: {
      title: "Updated Product test 777777777",
      price: 1000000,
      description: "A description is updated",
      categoryId: 1,
      images: ["https://placehold.co/600x400"],
    },
  });
});

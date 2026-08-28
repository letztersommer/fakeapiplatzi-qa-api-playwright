// curl 'https://conduit-api.learnwebdriverio.com/api/users' \
//   -H 'Accept: application/json, text/plain, */*' \
//   -H 'Accept-Language: en-GB,en-US;q=0.9,en;q=0.8,uk;q=0.7' \
//   -H 'Cache-Control: no-cache' \
//   -H 'Connection: keep-alive' \
//   -H 'Content-Type: application/json;charset=UTF-8' \
//   -H 'Origin: https://demo.learnwebdriverio.com' \
//   -H 'Pragma: no-cache' \
//   -H 'Referer: https://demo.learnwebdriverio.com/' \
//   -H 'Sec-Fetch-Dest: empty' \
//   -H 'Sec-Fetch-Mode: cors' \
//   -H 'Sec-Fetch-Site: same-site' \
//   -H 'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36' \
//   -H 'sec-ch-ua: "Google Chrome";v="149", "Chromium";v="149", "Not)A;Brand";v="24"' \
//   -H 'sec-ch-ua-mobile: ?0' \
//   -H 'sec-ch-ua-platform: "Windows"' \
//   --data-raw '{"user":{"email":"test@erer.rer","password":"qwerty12345","username":"qwerty"}}'

// import { test, expect } from "@playwright/test";

// test("Register user - registration should be successful", async ({
//   request,
// }) => {
//   const registerResponse = await request.post(
//     "https://conduit-api.learnwebdriverio.com/api/users",
//     {
//       data: {
//         user: {
//           email: "knklfenffdtylf@erer.com",
//           password: "qwerty12345",
//           username: "fdfddfefdtypkpkvfvf",
//         },
//       },
//     },
//   );

//   expect(registerResponse.status()).toBe(200);
// });

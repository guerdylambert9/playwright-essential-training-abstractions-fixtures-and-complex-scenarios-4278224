import { expect, request } from "@playwright/test"

export async function registerUser(email: string, password: string) {

  const apiUrl = process.env.API_URL
  const createRequestContext = await request.newContext();
  const response = await createRequestContext.post(`${apiUrl}/users/register`,
    {
      data: {
    first_name: "Gtest",
    last_name: "Guser",
    dob: "2001-01-01",
    phone: "1234567890",
    email: email,
    password: password,
    address: {
      street: "101 Testing Way",
      city: "Royal Palm Beach",
      state: "Florida",
      country: "US",
      postal_code: "55555"
      }
    },
  });

  expect(response.status()).toBe(201);
  return response.status();
}
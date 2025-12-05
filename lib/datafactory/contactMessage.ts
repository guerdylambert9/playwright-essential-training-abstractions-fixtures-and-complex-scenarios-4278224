import { request, expect } from "@playwright/test"

import exp = require("constants")

export async function contactMessage(authToken: string) {
  const apiUrl = process.env.API_URL;
  const createRequestContext = await request.newContext();

  const response = await createRequestContext.post(apiUrl + "/messages", {
    headers: {
      Authorization: `Bearer ${authToken}`,
      "Content-Type": "application/json",
    },
    data: {
      subject: "status-of-order",
      message:
        "I am testing sending a contact message about my order status then verify that message in My messages.",
      name: "Test2 User2",
    },
  });

  expect(response.status()).toBe(200);
  console.log("Contact message created successfully");
  return response.status();
}
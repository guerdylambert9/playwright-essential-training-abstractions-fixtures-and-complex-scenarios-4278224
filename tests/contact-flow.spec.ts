// contact-flow.spec.ts
import { test, expect } from "@playwright/test";
import { LoginPage } from "@pages/login/login.page";
import { registerUser } from "@datafactory/register";
import { contactMessage } from "@datafactory/contactMessage";

test("complete user flow: register, login, save state, and contact message", async ({
  page,
  context,
}) => {
  const authFile = ".auth/customer-auth.json";
  const email = `test${Date.now()}@test.com`;
  const password = "fjdWEdfs82@";

  // Step 1: Register user via API
  console.log("Registering new user...");
  await registerUser(email, password);

  // Step 2: Login via UI and save storage state
  console.log("Logging in...");
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(email, password);

  // Verify login success
  await expect(page.getByTestId("nav-menu")).toContainText("Test2 User2");
  await expect(page.getByTestId("page-title")).toContainText("My account");

  // Step 3: Save storage state
  console.log("Saving storage state...");
  await context.storageState({ path: authFile });

  // Step 4: Extract bearer token and send contact message
  console.log("Sending contact message...");

  // Get the authentication token from storage state or cookies
  const storageState = await context.storageState();
  console.log("Storage State: ", storageState);
  const cookies = storageState.cookies;

  // Find the authentication token cookie (adjust the name based on your app)
  // const authCookie = cookies.find(
  //   (cookie) =>
  //     cookie.name.includes("token") ||
  //     cookie.name.includes("auth") ||
  //     cookie.name.includes("session")
  // );
  const authCookie = cookies[0].value;

  if (authCookie) {
    const authToken = authCookie;
    //const authToken = authCookie.value;
    await contactMessage(authToken);
  } else {
    // Alternative: Get token from local storage
    const token = await page.evaluate(() => {
      return localStorage[0].value;
      // return (
      //   localStorage.getItem("authToken") ||
      //   localStorage.getItem("token") ||
      //   sessionStorage.getItem("authToken")
      // );
    });

    if (token) {
      await contactMessage(token);
      //await page.getByTestId("menu").click();
      await page.getByRole("menuitem").last().click();
      // click My messages
      await page.getByRole("menuitem").last().nth(1).nth(4).click();
      await expect(page.locator(".table").nth(1).first().nth(1)).toContainText(
        "I am testing sending a contact message then"
      );
      console.log(page.locator(".table").nth(1).first().nth(1).innerText);
      await page.pause();
    } else {
      console.log("No authentication token found");
    }
  }
});

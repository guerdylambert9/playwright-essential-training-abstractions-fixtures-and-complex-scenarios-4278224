import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');
  await page.getByTestId('nav-sign-in').click();
  await page.getByTestId('register-link').click();
  await page.getByTestId('first-name').click();
  await page.getByTestId("first-name").fill("Gtest");
  await page.getByTestId('last-name').click();
  await page.getByTestId('last-name').fill('Guser');
  
  await page.getByTestId("dob").click();
  await page.getByTestId("dob").fill("2001-01-01");
  
  await page.getByTestId('street').click();
  await page.getByTestId('street').fill('101 Testing Way');

  await page.getByTestId('postal_code').click();
  await page.getByTestId('postal_code').fill('55555');

  await page.getByTestId('city').click();
  await page.getByTestId('city').fill('Royal Palm Beach');
  await page.getByTestId('state').click();
  await page.getByTestId('state').fill('Florida');

  await page.getByTestId('country').selectOption('US');
  await page.getByTestId('phone').click();
  await page.getByTestId('phone').fill('5555555555');

  await page.getByTestId('email').click(); 
  await page.getByTestId('email').fill('guerdytestemail@test.com');
  
  //await page.getByRole('button').filter({ hasText: /^$/ }).click();
  await page.getByTestId('password').click();
  await page.getByTestId('password').fill('GuerdytestP@ssword9');
  
  await page.getByTestId('register-submit').click();
});
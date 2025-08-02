import { Given } from "@cucumber/cucumber";

Given('I am on the Google search page', async ({ page }) => {
  await page.goto('https://www.google.com');
});

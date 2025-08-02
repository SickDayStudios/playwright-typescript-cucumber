import { Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

Then('I should see results related to {string}', async (searchTerm, { page }) => {
  const results = await page.$$('h3');
  const titles = await Promise.all(results.map(result => result.innerText()));
  expect(titles).toContain(searchTerm);
});

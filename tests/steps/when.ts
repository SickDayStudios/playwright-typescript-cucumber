import { When } from "@cucumber/cucumber";

When('I search for {string}', async (searchTerm, { page }) => {
  await page.fill('input[name="q"]', searchTerm);
  await page.keyboard.press('Enter');
});

const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

let browser, context, page;

Before(async function () {
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();
  this.page = page; // expose page to steps via `this`
});

After(async function () {
  await browser.close();
});

Given('I open the login page', async function () {
  await this.page.goto('https://example.com/login');
  await this.page.pause();
});

When('I login with valid credentials', async function () {
  await this.page.fill('input[name="username"]', 'testuser');
  await this.page.fill('input[name="password"]', 'password123');
  await this.page.click('button[type="submit"]');
});

Then('I should see the dashboard', async function () {
  await this.page.waitForSelector('#dashboard');
});

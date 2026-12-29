const { chromium } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');

async function globalSetup() {

    const browser = await chromium.launch();

    const context = await browser.newContext();

    const page = await context.newPage();

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        process.env.USERNAME,
        process.env.PASSWORD
    );

    await page.waitForURL(
        url => !url.toString().includes('signin')
    );

    await context.storageState({
        path: './auth/auth.json'
    });

    await browser.close();
}

module.exports = globalSetup;
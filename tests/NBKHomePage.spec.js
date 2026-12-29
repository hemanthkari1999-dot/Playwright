const { test, expect } = require('../Fixtures/baseTest');
const credentials = require('../config/credentials');

test('Verify Home Page Title',

async ({ homePage, loginPage, page }) => {

    await loginPage.navigate();
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).not.toHaveURL(/signin/);

    await homePage.navigate();

    await homePage.verifyHomePageLoaded();

    const title =
        await homePage.getTitle();

    await homePage.clickSideMenuButton();

    console.log(title);
});
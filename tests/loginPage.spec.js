const { test, expect } = require('../Fixtures/baseTest');
const credentials = require('../config/credentials');

test('Verify Login',

async ({ loginPage, page }) => {

    if (!credentials.username || !credentials.password) {
        throw new Error('Set username and password in config/credentials.js');
    }

    await loginPage.navigate();

    await loginPage.login(
        credentials.username,
        credentials.password
    );

    await expect(page)
        .not.toHaveURL(/signin/);
});

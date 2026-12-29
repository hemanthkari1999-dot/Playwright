const { test, expect } = require('@playwright/test');

test('Save login session', async ({ page }) => {

    await page.goto(
        'https://practicetestautomation.com/practice-test-login/'
    );

    await page.locator('#username').fill('student');

    await page.locator('#password').fill('Password123');

    await page.locator('#submit').click();

    // Validate login
    await expect(page.locator('.post-title'))
        .toHaveText('Logged In Successfully');

    // Save authentication
    await page.context().storageState({
        path: 'storageState.json'
    });

    console.log('Login session saved');

});
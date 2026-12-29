const{ test, expect } = require('@playwright/test');

test.describe('test suite', () => {


    test('login test', async ({ page }) => {


        await page.goto('https://practicetestautomation.com/practice-test-login/');

        await page.locator('#Practice').click();

        
    });


});
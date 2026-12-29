const { test, expect } = require('@playwright/test');


const HomePage = require('../pages/pages/homePage');
const RahulShettyPage = require('../pages/pages/rahulShettypage');

const config = require('../config/config');

test.describe('Home Page Tests', () => {
    test('Validate automation practice home page', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.navigate(config.url1);
        const title = await homePage.getTitle();
        expect(title).toBe('Automation Testing Practice');
    });

    test('Validate Rahul Shetty login button', async ({ page }) => {
        const rahulShettyPage = new RahulShettyPage(page);
        await rahulShettyPage.navigate(config.url2);
        await rahulShettyPage.clickLoginButton();
    });
});

test('automation practice home page', async ({ page }) => {
    

    await page.goto('https://testautomationpractice.blogspot.com/');


    const checkboxes = page.locator('//input[@type="checkbox"]');

    const count = await checkboxes.count();

    console.log(count);

    for(let i=0 ; i<count ; i++){

        await checkboxes.nth(i).check();
    }
});
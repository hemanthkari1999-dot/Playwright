const{ test, expect } = require('@playwright/test');

test('Window handling', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/?m=1');

    await page.locator('#PopUp').click();

    const pages = page.context().pages();

    const window1 = pages[1];

    await window1.waitForLoadState();

    await window1.bringToFront();

    console.log("title of this page = " + await window1.title());




});
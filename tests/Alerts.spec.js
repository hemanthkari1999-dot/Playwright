const{ test, expect } = require('@playwright/test');

test('handle alerts', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/?m=1');

    page.on('dialog', async alert =>{

        await alert.accept();

        console.log('Alert message : '+ alert.message());
    })

    await page.locator('//button[@id="alertBtn"]').click();

    
});
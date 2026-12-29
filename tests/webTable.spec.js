const { test, expect } = require('@playwright/test');

test('hanlde web table', async ({ page }) => {


    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');


    const table = page.locator('//table[@name="courses"]');

    const rows = table.locator('tr');

    const rowCount = await rows.count();

    console.log("number of rows in the table: "+rowCount);

    const columns = rows.first().locator('th, td');

    const columnCount = await columns.count();

    console.log("number of columns in the table: "+columnCount);

    let maxPrice = 0;
    let courseName = "";


    for(let i=1 ; i<rowCount ; i++){

        const row = rows.nth(i);

        const name = await row.locator('td').nth(1).innerText();

        const priceText = await row.locator('td').nth(2).innerText();

        console.log(" course name = "+name+" price = "+priceText);

        const price = Number(priceText);

        if(price>maxPrice){

            maxPrice = price;
            courseName = name;
        }
    }

    console.log("Highest price = "+maxPrice+" course = "+courseName);

});
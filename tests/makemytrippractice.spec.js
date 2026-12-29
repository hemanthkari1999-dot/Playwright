const { test, expect } = require('@playwright/test');
 const { chromium } = require('@playwright/test');

test('book a ticket in makeMyTrip', async({  }) => {
   

   const browser = await chromium.launch({
                headless: false
            });

    const context = await browser.newContext(); // Fresh context
    const page = await context.newPage();         

    await page.goto('https://www.makemytrip.com/');

    const closeBtn =  page.locator('//span[@class="commonModal__close"]');

    await closeBtn.isVisible().then(async (isVisible) => {

        
            await closeBtn.click();
      
    });


    await page.locator('//label[@for="departure"]').click();

    const dateCells = page.locator('//div[@class="DayPicker-Day"]');

    const cellCount = await dateCells.count();

   let minPrice = Number.MAX_VALUE;
   let cheapestDate = null;
   let cheapestDateText = '';

for(let i = 0; i < cellCount; i++){

    const cell = dateCells.nth(i);

    const text = await cell.innerText();

    const matches = text.match(/\d[\d,]*/g);

    if(!matches || matches.length < 2){
        continue;
    }

    const price = parseInt(matches[1].replace(/,/g, ''));

    if(price < minPrice){

        minPrice = price;
        cheapestDate = cell;      // locator
        cheapestDateText = text;  // text
    }
}

console.log(`Cheapest date: ${cheapestDateText}`);
console.log(`Minimum price: ${minPrice}`);

if(cheapestDate){

    console.log(`Selecting date`);
    await cheapestDate.click();
}
    else{
        console.log('No suitable date found with price greater than 500.');
    }

    await page.waitForTimeout(3000);



})
const { test, expect, chromium } = require('@playwright/test');

test('book a ticket in makeMyTrip', async() => {


    const browser = await chromium.launch({ headless: false });

    const context = await browser.newContext();

    const context2 = await browser.newContext();

    const page = await context2.newPage();


    await page.goto('https://www.makemytrip.com/');

    const closeBtn = page.locator('//span[@class="commonModal__close"]');

    await closeBtn.isVisible().then(async (isVisible) => {

        if(isVisible){
            await closeBtn.click();
        }
    })


    await page.locator('//label[@for="departure"]').click();

    const dateCells = page.locator('//div[@class="DayPicker-Day"]');

    const count = await dateCells.count();

    let minPrice = Number.MIN_VALUE;

    let chepeastDate = null;

    let cheapestDateText = '';

    for(let i=0 ; i<count ; i++){

        const cell = await dateCells.nth(i);

       

         const text = await cell.innerText();

    const matches = text.match(/\d[\d,]*/g);
if(!matches || matches.length < 2){
        continue;
    }

    const price = parseInt(matches[1].replace(/,/g, ''));

        if(minprice<price){

            minprice=price;
            chepeastDate=cell;
            cheapestDateText=text;


        }


        console.log(`minimum price : ${minPrice}`);
        console.log('cheapestDate : '+chepeastDate);
        console.log('cheapestDateText : '+cheapestDateText);


    }

    if(cheapestDate){

        await chepeastDate.click();
    }
    else{

        console.log('not found');
    }

    await page.waitForTimeout(5000);

})
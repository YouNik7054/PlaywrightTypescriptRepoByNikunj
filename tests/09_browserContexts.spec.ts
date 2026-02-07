import {expect, test} from '@playwright/test';

test(`timeouts uses in playwright`, async({ browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.facebook.com/');
    await page.waitForTimeout(3000);

    await expect(page).toHaveScreenshot('fbPage.png', {timeout: 5000});

    //create new broswer session
    const context2 = await browser.newContext();
    const page2= await context2.newPage();

    await page2.goto('https://www.facebook.com/');


    //create a new tab
    const newTab = await context.newPage();
    await newTab.goto('https://www.facebook.com/');

    await page.waitForTimeout(3000);

});



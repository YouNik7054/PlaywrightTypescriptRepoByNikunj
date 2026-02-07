import {expect, test} from '@playwright/test';

test(`timeouts uses in playwright`, async({page})=>{

    await page.goto('https://www.facebook.com/');
    await page.waitForTimeout(3000);

    //global timeout can set in playwright.config.js file

    //test level timeout
    test.setTimeout(20000);

    //Glonal Assertion timeout exception, can set in playwright.config.js file, by adding expect : { timeout: 20000}

    //individual assertion timeout
    await expect(page).toHaveScreenshot('fbPage.png', {timeout: 5000});

    //Gloabal action timeouts
    //use :{ actionTimeout: 5000, }

    //Individual action timeout
    await page.locator('').click({timeout: 5000});

    //Global all test execution timeout
    //global timeout can set in playwright.config.js file > globalTimeout: 60*60000,


})



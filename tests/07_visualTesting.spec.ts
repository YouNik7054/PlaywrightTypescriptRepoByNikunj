import {expect, test} from '@playwright/test';

test(`capture the screenshot of the page`, async({page})=>{

    await page.goto('https://www.facebook.com/');
    await page.waitForTimeout(3000);

    await expect(page).toHaveScreenshot('fbPage.png');


})



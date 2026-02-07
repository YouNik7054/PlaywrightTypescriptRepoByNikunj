import {expect, test} from '@playwright/test';

const searchKeywords = ['Playwright by Testers Talk','Cypress by testers talk','API testing by testers talk'];

for(const search of searchKeywords){

test(`capture the screenshot of the page ${search}`, async({page})=>{

    await page.goto('https://www.youtube.com/@testerstalk');

    await page.getByPlaceholder('Search').first().fill(search);
    await page.keyboard.press('Enter');

    await page.waitForTimeout(3000);

})
}


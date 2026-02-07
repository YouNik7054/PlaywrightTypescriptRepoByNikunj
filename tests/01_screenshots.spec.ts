import {expect, test} from '@playwright/test';

test('capture the screenshot of the page', async({page})=>{

    await page.goto('https://www.youtube.com/@testerstalk');

    //Element screenshot
    await page.locator(`#page-header-container`).screenshot({path: './screenshots/ElementScreenshot.png'});

    //Page screenshot
    await page.screenshot({path:'./screenshots/pageScreenshot.png'});

    //full page screenshot
    await page.screenshot({path:'./screenshots/fullPageScreenshot.png', fullPage: true});

})
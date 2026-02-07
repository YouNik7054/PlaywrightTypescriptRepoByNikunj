import {expect, test} from '@playwright/test';

test.describe("alert group", ()=> {

    test(`Simple Alerts in playwright`, async({ browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://demoqa.com/alerts');

    page.once('dialog', alert => {
        alert.accept();
        console.log('alert text: '+alert.message());
    })

    //await page.locator('#alertButton').click();
    //await page.locator('#timerAlertButton').click();
    await page.locator('#confirmButton').click();
    await page.waitForTimeout(3000);

});

test(`Prompt Alerts in playwright`, async({ browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://demoqa.com/alerts');

    page.once('dialog', async (alert) => {
        console.log('alert text: '+alert.message());
        await alert.accept('nik prompt');
        
    })

    //await page.locator('#alertButton').click();
    //await page.locator('#timerAlertButton').click();
    await page.locator('#promtButton').click();
    const result = await page.locator('#promptResult').innerText();
    console.log('Result text: '+ result);
    expect(result).toContain('nik prompt');
    await page.waitForTimeout(3000);

});

test(`failed case`, async({ browser})=>{

 
    expect(true).toBe(false);

});

})


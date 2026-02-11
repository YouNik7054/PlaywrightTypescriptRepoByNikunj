import {test, expect} from '@playwright/test';

test('verify that checkboxxess', {tag: "@PlaywrightWithJenkins"} ,async ({page})=>{
    
    await page.goto('https://testautomationpractice.blogspot.com/?m=1');

    const days = ['sunday', 'monday', 'tuesday', 'wednesday','thursday','friday', 'Saturday'];


    for(const d of days){
        await page.getByRole('checkbox', {name: d.toLowerCase()}).click();
    }

    const allDays = await page.getByLabel('Days:').allInnerTexts();


    await page.waitForTimeout(5000);
})

test('verify that checkboxxess using elements for loop' ,{tag: "@PlaywrightWithJenkins"} ,async ({page})=>{
    
    await page.goto('https://testautomationpractice.blogspot.com/?m=1');

    const allDays = await page.$$(`.form-group input[type='checkbox']`);

    for(const day of allDays){
        await day.check();
    }

    for(const day of allDays){
        await day.click();
    }

    for(const day of allDays){
        expect(await day.isChecked()).toBeTruthy();
    }

    // for(let i=0; i<allDays.length;i++){
    //     await allDays[i].click();
    // }

    // const counts = await allDays.count();
    // for (let i=0; i < counts ; i++){
    //     await allDays.nth(i).click();
    // }

    await page.waitForTimeout(5000);
})
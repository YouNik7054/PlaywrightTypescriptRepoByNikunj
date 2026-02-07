import {expect, test} from '@playwright/test';

test('Handling dropdown lists', async({page})=>{

    await page.goto('https://www.facebook.com/');

    //select dropdown by value
    await page.getByRole('button',{name: 'Create new account'}).click();
    await page.getByLabel('Month').selectOption('3');

    //select dropdown using visible text
    await page.getByLabel('Month').selectOption('Jul');


    //validate all the options
    await expect(page.locator('#month option')).toContainText(['Jann','Feb','Mar','Apr','Nov','Dec']);

})
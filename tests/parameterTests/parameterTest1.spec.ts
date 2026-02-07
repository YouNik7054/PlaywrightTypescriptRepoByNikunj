import {expect, test} from '@playwright/test';

//test data
const searchItems:string[] = ['laptop','gift card', 'smartphone', 'monitor'];

//using for of loop
// for (const item of searchItems){
//     test('sdag',()=>{})
// }

// //using forEach function
// searchItems.forEach((items)=>{
//     test('test with foreach',async({page})=>{})
// })




test('Parametere test 1', async({page})=>{

    await page.goto('https://www.facebook.com/');

    //select dropdown by value
    await page.getByRole('button',{name: 'Create new account'}).click();
    await page.getByLabel('Month').selectOption('3');

    //select dropdown using visible text
    await page.getByLabel('Month').selectOption('Jul');


    //validate all the options
    await expect(page.locator('#month option')).toContainText(['Jann','Feb','Mar','Apr','Nov','Dec']);

})
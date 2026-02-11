// import {expect, test} from '@playwright/test';

// test('Selecting a date from calendar', async({page})=>{

//     await page.goto('https://jqueryui.com/datepicker/');

//     const iframe = page.frameLocator(`.demo-frame`);

//     //Hardcoded date
//     // await iframe.locator(`#datepicker`).fill('07/24/2026');

//     //dynamic date selection (Today's Date)
//     // await iframe.locator(`#datepicker`).click();
//     // await iframe.locator(`.ui-datepicker-today`).click();


//     // //Past dates selection
//     // await iframe.locator(`#datepicker`).click();
//     // await iframe.getByTitle('Prev').click();
//     // await iframe.locator(`text='16'`).click();

//     //Future dates selection
//     await iframe.locator(`#datepicker`).click();
//     await iframe.getByTitle('Next').click();
//     await iframe.locator(`text='16'`).click();

//     await selectDate(iframe, '24', 'July', '2023');

//     await page.waitForTimeout(3000);

// });

// async function selectDate(frame: any, day: string, month: string, year: string) {

//     while(true){
//         const displayedMonth = await frame.locator('.ui-datepicker-month').textContent();
//         const displayedYear = await frame.locator('.ui-datepicker-year').textContent();

//         if(displayedMonth === month && displayedYear === year){
//             break;
//         }

        

//         if(displayedYear > year || displayedYear === year)


//     }




// }
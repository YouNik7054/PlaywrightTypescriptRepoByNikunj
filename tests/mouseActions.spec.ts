import {expect, test} from '@playwright/test';

test('Handling dropdown lists', async({page})=>{

    await page.goto('https://jqueryui.com/droppable/');

   //middle button click of mouse
   await page.locator('//a[text()="Draggable"]').click({button: 'middle'});

    //right button click of mouse
   await page.locator('//a[text()="Draggable"]').click({button: 'right'});

   await page.getByTitle('jQuery UI').first().hover();
   await page.waitForTimeout(3000);
})
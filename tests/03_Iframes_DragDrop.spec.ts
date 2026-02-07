import {expect, test} from '@playwright/test';

test('Handling iframes and drag drop elements', async({page})=>{

    await page.goto(`${process.env.URL}`);

    const frameLocator = page.frameLocator(`.demo-frame`);


    //drag and drop elements
    const dragElement = frameLocator.locator(`#draggable`);
    const dropElement = frameLocator.locator(`#droppable`);

    await dragElement.dragTo(dropElement);

})
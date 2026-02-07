import {test, expect} from '@playwright/test';
import {RegistrationPage} from '../pages/RegistrationPage';
import {validUser, invalidUser} from '../tests/test-data/registerUserData'

test.beforeAll(async()=>{
    console.log("Running before all hook");
})

test.beforeEach(async()=>{
    console.log("Running before each hook")
})

test("Verify that user can register successfully'", async ({page}) => {

    const registrationPage = new RegistrationPage(page);

    await test.step('Naviagting to testing website', async()=>{
        await registrationPage.navigateTo();
    })

    await test.step('filling the registration form', async()=>{
            await registrationPage.fillForm(validUser);
            await page.waitForTimeout(5000);
            await registrationPage.clickOnSubmitButton();
    })

})

test("Verify that form is not submitted with invalid data", async ({page}) => {

    const registrationPage = new RegistrationPage(page);
    await registrationPage.navigateTo();
    await registrationPage.fillForm(invalidUser);
    await registrationPage.clickOnSubmitButton();
    await page.waitForTimeout(5000);

})

test.afterEach(async()=>{
    console.log("Running after each hook")
})

test.afterAll(async()=>{
    console.log("Running after all hook");
})
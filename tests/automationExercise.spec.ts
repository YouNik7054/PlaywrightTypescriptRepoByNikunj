import {test, expect, chromium, Browser, BrowserContext} from '@playwright/test';
import {LoginPage} from '../pages/loginPage';
import {SignUpPage} from '../pages/signUpPage';
import {validSignUpData, validAccountInformation} from '../tests/test-data/signUpData';


test('Register User successfully',async () =>{

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    const loginPage = new LoginPage(page);
    const signUpPage = new SignUpPage(page);

    await loginPage.navigateToLoginPage();
    await page.getByText(` Signup / Login`).click();
    expect(await loginPage.isNewUserSignupVisible()).toBeTruthy();

    await loginPage.signUp(validSignUpData);


    expect(await signUpPage.isSignUpPageTitleVisible()).toBeTruthy();
    await signUpPage.fillAccountInformation(validAccountInformation);
    
    expect(await signUpPage.isConformationPageVisible()).toBeTruthy();
    
    await page.waitForTimeout(3000);


})
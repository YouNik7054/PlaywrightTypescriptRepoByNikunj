import {test, expect, Page} from '@playwright/test';
import {RegisterPage} from '../pages/RegisterPage';
import { invalidUser, validUser} from '../tests/test-data/user.data';
import {SignUpMessages} from '../utils/messages';

test("Verify signup process with valid data", async ({page})=>{

    const signUpPage = new RegisterPage(page);
    await page.goto("https://www.demoblaze.com/index.html");
    await signUpPage.signUp(validUser);

    await signUpPage.handleAlert(SignUpMessages.SUCCESS);
        
});

test("Verify signup process with invalid data", async ({page})=>{

    const signUpPage = new RegisterPage(page);
    await page.goto("https://www.demoblaze.com/index.html");
    await signUpPage.signUp(invalidUser);

    await signUpPage.handleAlert(SignUpMessages.SUCCESS);     
});
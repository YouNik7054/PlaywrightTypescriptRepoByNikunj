import {Page, Locator} from '@playwright/test';
import {signUpData} from '../tests/test-data/signUpData';

export class LoginPage{

    private readonly page: Page;
    private readonly newUserSignup: Locator;
    private readonly nameTextbox: Locator;
    private readonly emailTextbox: Locator;
    private readonly signUpButton: Locator;


    constructor(page: Page){
        this.page = page;
        this.newUserSignup = page.locator(`.signup-form`);
        this.nameTextbox = page.getByPlaceholder(`name`);
        this.emailTextbox = page.locator(`[data-qa='signup-email']`);
        this.signUpButton = page.getByRole('button', {name:'Signup'});
    }

    async navigateToLoginPage(){
        await this.page.goto(`/`);
    }

    async isNewUserSignupVisible(){
        return await this.newUserSignup.isVisible();
    }

    async enterName(name: string){
        await this.nameTextbox.fill(name);
    }

    async enterEmail(email: string){
        await this.emailTextbox.fill(email);
    }

    async clickOnSignUpButton(){
        await this.signUpButton.click();
    }

    async signUp(userdata: signUpData){
        await this.enterName(userdata.name);
        await this.enterEmail(userdata.email);
        await this.clickOnSignUpButton();
    }

}
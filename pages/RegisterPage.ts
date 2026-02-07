import {Locator, Page, expect} from '@playwright/test'
import { faker } from '@faker-js/faker'

export class RegisterPage {

    private readonly page: Page;
    private readonly signUpLink: Locator;
    private readonly userName: Locator;
    private readonly password: Locator;
    private readonly signUpButton: Locator;

    constructor(page: Page){

        this.page = page;
        this.signUpLink = page.locator('#signin2');
        this.userName = page.locator(`#sign-username`);
        this.password = page.locator(`#sign-password`);
        this.signUpButton = page.locator(`button[onClick='register()']`);

    }

    async isSignUpButtonVisible(): Promise<boolean>{
        return await this.signUpButton.isVisible();
    }
    async openSignUpModel(){
        await this.signUpLink.click();
    }

    async enterUserName(userName: string){
        await this.userName.fill(userName);
    }

    async enterPassword(password: string){
        await this.password.fill(password);
    }

    async clickOnSignUpButton(){
        await this.signUpButton.click();
    }   

    async signUp(user: {username: string, password: string}){
        await this.openSignUpModel();
        await this.enterUserName(user.username);
        await this.enterPassword(user.password);
        await this.clickOnSignUpButton();
    }    

    async handleAlert(expectedMessage: string): Promise<void>{
        this.page.on('dialog', async dialog => {
            expect(dialog.message()).toContain(expectedMessage);
            await dialog.accept();
        })
    }

}

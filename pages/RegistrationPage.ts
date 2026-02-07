import {expect, Locator, Page} from '@playwright/test';
import {userdata} from '../tests/test-data/registerUserData';


export class RegistrationPage{

    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;
    readonly mobile: Locator;
    readonly birthDate: Locator;
    readonly subjects: Locator;
    // readonly hobbiesCheckbox: Locator;
    readonly picture: Locator;
    readonly currentAddressTextbox: Locator;
    readonly stateDropdown: Locator;
    readonly cityDropdown: Locator;
    // readonly datePickerHeader: Locator;
    readonly submitButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.firstName = page.locator(`#firstName`);
        this.lastName = page.locator(`#lastName`);
        this.email = page.locator(`#userEmail`);
        this.mobile = page.locator(`#userNumber`);
        this.subjects = page.locator(`#subjectsInput`);
        this.currentAddressTextbox = page.locator(`#currentAddress`);
        this.submitButton = page.locator(`#submit`);
        this.birthDate = page.locator(`#dateOfBirthInput`);
        this.stateDropdown = page.locator(`react-select-3-input`);
        this.cityDropdown = page.locator(`react-select-4-input`);
        this.picture = page.locator(`#uploadPicture`);

    }

    async navigateTo(){
        await this.page.goto("https://demoqa.com/automation-practice-form");
    }

    async fillFirstName(firstName: string){
        await this.firstName.fill(firstName);
    }

    async fillLastName(lastName: string){
        await this.lastName.fill(lastName);
    }    

    async fillEmail(email: string){
        await this.email.fill(email);
    }        

    async selectGender(gender: string){
        await this.page.getByText(gender, { exact: true }).click();
    }    

    async fillMobileNumber(mobileNumber: string){
        await this.mobile.fill(mobileNumber);
    }           

    async filladdress(address: string){
        await this.currentAddressTextbox.fill(address);
    }    

    async selectDOB(dob: string){
        await this.birthDate.click();
        await this.page.keyboard.press('Control+A');
        await this.page.keyboard.type(dob);
        await this.page.keyboard.press('Enter');
    }

    async selectSubjects(subject: string){
        await this.subjects.fill(subject);
        await this.page.keyboard.press('Enter');
    }

    async selectHobbies(hobbies: string[]){
        for (const hobby of hobbies){
            await this.page.waitForTimeout(2000);
            await this.page.getByText(hobby, {exact: true}).scrollIntoViewIfNeeded();
            await this.page.getByText(hobby, {exact: true}).click();
        }
    }

    async uploadPicture(filePath: string){
        await this.picture.setInputFiles(filePath);
    }

    async selectStateAndCity(state: string, city: string){
        await this.page.locator(`#state`).click();
        await this.page.keyboard.type(state);
        await this.page.keyboard.press('Enter');

        await this.page.locator(`#city`).click();
        await this.page.keyboard.type(city);
        await this.page.keyboard.press('Enter');

    }

    async fillForm(user: userdata) {
        await this.fillFirstName(user.firstName);
        await this.fillLastName(user.lastName);
        await this.fillEmail(user.email);
        await this.selectGender(user.gender);
        await this.fillMobileNumber(user.mobile);
        await this.selectDOB(user.dob);
        await this.selectSubjects(user.subjects);
        await this.selectHobbies(user.hobbies);
        await this.uploadPicture(user.picturePath);
        await this.filladdress(user.address);
        await this.selectStateAndCity(user.state, user.city);
    }

    async clickOnSubmitButton() {
        await this.submitButton.click();
    }
}



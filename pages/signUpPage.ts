import {Page, Locator} from '@playwright/test';
import {accountInformation} from '../tests/test-data/signUpData';


export class SignUpPage{

    private readonly page: Page;
    private readonly signUpPageTitle: Locator;
    private readonly nameTextbox: Locator;
    private readonly emailTextbox: Locator;
    private readonly passwordTextbox: Locator;
    private readonly daysDropdown: Locator;
    private readonly monthDropdown: Locator;
    private readonly yearDropdown: Locator;
    private readonly firstNameField: Locator;
    private readonly lastNameField: Locator;
    private readonly companyField: Locator;
    private readonly addressField: Locator;
    private readonly countryDropdown: Locator;
    private readonly stateField: Locator;
    private readonly cityField: Locator;
    private readonly zipcodeField: Locator;
    private readonly mobileNumberField: Locator;
    private readonly createAccountButton: Locator;


    constructor(page: Page){
        this.page = page;
        this.signUpPageTitle = page.getByText(`Enter Account Information`);
        this.nameTextbox = page.locator('#name');
        this.emailTextbox = page.locator(`#email`);
        this.passwordTextbox = page.locator(`#password`);
        this.daysDropdown = page.locator(`#days`);
        this.monthDropdown = page.locator(`#months`);
        this.yearDropdown = page.locator(`#years`);
        this.firstNameField = page.locator(`#first_name`);
        this.lastNameField = page.locator(`#last_name`);
        this.companyField = page.locator(`#company`);
        this.addressField = page.locator(`#address1`);
        this.countryDropdown = page.locator(`#country`);
        this.stateField = page.locator(`#state`);
        this.cityField = page.locator(`#city`);
        this.zipcodeField = page.locator(`#zipcode`);
        this.mobileNumberField = page.locator(`#mobile_number`);
        this.createAccountButton = page.getByRole('button', {name:'Create Account'});

    }

    async isSignUpPageTitleVisible(){
        return this.signUpPageTitle.isVisible();
    }

    async selectTitle(gender: string){
        await this.page.getByRole('radio',{name: gender}).click();
    }

    async getName(){
        return await this.nameTextbox.getAttribute('value');
    }

    async getEmail(){
        return await this.emailTextbox.getAttribute('value');   
    }

    async enterPassword(password:string){
        await this.passwordTextbox.fill(password);
    }

    async selectDay(day: string){
        await this.daysDropdown.selectOption(day);
    }

    async selectMonth(month: string){
        await this.monthDropdown.selectOption(month);
    }

    async selectYear(year: string){
        await this.yearDropdown.selectOption(year);
    }

    async enterFirstname(firstName: string){
        await this.firstNameField.fill(firstName);
    }

    async enterLastname(lastName: string){
        await this.lastNameField.fill(lastName);
    }

    async enterCompany(company: string){
        await this.companyField.fill(company);
    }

    async enterAddress(address: string){
        await this.addressField.fill(address);
    }

    async selectCountry(country: string){
        await this.countryDropdown.selectOption(country);
    }

    async enterStateName(state: string){
        await this.stateField.fill(state);
    }

    async enterCity(city: string){
        await this.cityField.fill(city);
    }

    async enterZipcode(zipcode: string){
        await this.zipcodeField.fill(zipcode);
    }

    async enterMobileNumber(mobileNumber: string){
        await this.mobileNumberField.fill(mobileNumber);
    }

    async clickOnCreateAccountButton(){
        await this.createAccountButton.click();
    }

    async isConformationPageVisible(){
        return await this.page.locator(`[data-qa='account-created']`).isVisible();
    }
    
    async fillAccountInformation(accountInfo: accountInformation){
        await this.selectTitle(accountInfo.gender);
        await this.enterPassword(accountInfo.password);
        await this.selectDay(accountInfo.day);
        await this.selectMonth(accountInfo.month);
        await this.selectYear(accountInfo.year);
        await this.enterFirstname(accountInfo.firstName);
        await this.enterLastname(accountInfo.lastName);
        await this.enterCompany(accountInfo.company);
        await this.enterAddress(accountInfo.address);
        await this.selectCountry(accountInfo.country);
        await this.enterStateName(accountInfo.state);
        await this.enterCity(accountInfo.city);
        await this.enterZipcode(accountInfo.zipcode);
        await this.enterMobileNumber(accountInfo.mobileNumber);
        await this.clickOnCreateAccountButton();
    }
}


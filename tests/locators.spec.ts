import {test, expect, Locator} from '@playwright/test';

// These are the recommended built-in locators.
// To practice this -- 

//DOM is an API interface provided by the browser


// page.getByRole() to locate by explicit and implicit accessibility attributes.
// page.getByText() to locate by text content.
// page.getByLabel() to locate a form control by associated label's text.
// page.getByPlaceholder() to locate an input by placeholder.
// page.getByAltText() to locate an element, usually image, by its text alternative.
// page.getByTitle() to locate an element by its title attribute.
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

test("Verify playwright built in locators", async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

//1. All images should have an alt attribute that describes the image. You can locate an image based on the text alternative using 
//page.getByAltText().
    const logo= page.getByAltText("nopCommerce demo store")
    await expect(logo).toBeVisible();

//2. Find an element by the text it contains. You can match by a substring, exact string, or a regular expression when using 
//page.getByText().
    await expect(page.getByText("Welcome to our store")).toBeVisible();

//3. page.getByRole()  --- Interective elements like links, buttons, checkboxex, radiobuttons
// Role means buttons, checkboxes, headings, links, lists, tables and many more ARIA roles
    await page.getByRole("link", {name: 'Register'}).click();
    await expect(page.getByRole("heading", {name:'Register'})).toBeVisible(); 

//4. page.getByLabel() -- Locate form control
    await page.getByLabel('First name:').fill('Nikunj');
    await page.getByLabel('Last name:').fill('Patel');
    await page.getByLabel('Email:').fill('nikunj.qa1234@yopmail.com');    

//5. page.getByPlaceholder() - locate an input by placeholder attribute
    await page.getByPlaceholder('Search store').fill('Apple Macbook pro');

//6. page.getByTitle() - locate an element by its title 

//7. page.getByTestId() - locate an elemett by data-testid atrr


})
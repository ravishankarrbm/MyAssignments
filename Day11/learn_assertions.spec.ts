import {test,expect} from "@playwright/test";

test("Test to learn asserstions",async({page})=>{

    //load the url testleaf
    await page.goto("https://leaftaps.com/opentaps/control/main");

    //to validate the title - page assertion as it not dealed with element
    //await expect(page).toHaveTitle(/Automation Platform/,{timeout:10000});
    //soft Assertion
    await expect.soft(page).toHaveTitle("Leaftaps - TestLeaf Automation Platf",{timeout:10000});

    //to validate the url
    await expect(page).toHaveURL(/leaftaps/);

    //element level assertions
    let userName = page.getByRole("textbox",{name:"Username"});
    await expect(userName).toBeVisible();

    //to have text
    let usernameLabel = page.locator("//label[text()='Username']");
    await expect(usernameLabel).toHaveText("Username");



})
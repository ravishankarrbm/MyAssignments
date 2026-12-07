import test from "@playwright/test"

test("Test to verify leaftaps Login",async({page})=>{

    //load the leaftaps url
    await page.goto("https://leaftaps.com/opentaps/control/main");

    //enter the username
    await page.getByRole("textbox",{name:"Username"}).fill("Demosalesmanager");

    //Enter the password
    await page.getByRole("textbox",{name:"Password"}).fill("crmsfa");

    //Click the login button
    await page.getByRole("button",{name:"Login"}).click();

    //timeout
    await page.waitForTimeout(5000);

})
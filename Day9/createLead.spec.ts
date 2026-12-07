import test from "@playwright/test"

test("Test to verify Create Lead",async({page})=>{

    //load the leaftaps url
    await page.goto("https://leaftaps.com/opentaps/control/main");

    //enter the username
    await page.getByRole("textbox",{name:"Username"}).fill("democsr2");

    //Enter the password
    await page.getByRole("textbox",{name:"Password"}).fill("crmsfa");

    //Click the login button
    await page.getByRole("button",{name:"Login"}).click();

    //click crmsfa
    await page.getByText("CRM/SFA").click();

    //select leads tab
    await page.getByText("Leads",{exact:true}).click();

    //Click create lead option
    await page.getByRole("link",{name:"Create Lead"}).click();
    ////a[text()='Create Lead']

    //Fill company name
    await page.locator("#createLeadForm_companyName").fill("iSportz");

    //fill first name
    await page.locator("#createLeadForm_firstName").fill("Ravishankar");

    //fill last name
    await page.locator("#createLeadForm_lastName").fill("Rathinasamy");

    //Select option on source
    await page.locator("#createLeadForm_dataSourceId").selectOption({index:2});

    //click submit button
    await page.locator("[name='submitButton']").click();

    //timeout
    await page.waitForTimeout(5000);

})
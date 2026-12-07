import test from "@playwright/test";

test("test to verify click dropdown",async({page})=>{

    //goto leafgroup website
    await page.goto("https://leafground.com/");

    //select the element menu
    await page.locator(".pi pi-server layout-menuitem-icon").click();

    //click the option
    await page.getByText("Dropdown",{exact:true}).click();

    //wait ffor timeout
    await page.waitForTimeout(5000);
})
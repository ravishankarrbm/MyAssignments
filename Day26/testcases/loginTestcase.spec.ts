import test from "@playwright/test";

import {loginPage} from "../pages/loginPage"

test("Test to have the loginpage methods",async({page})=>{
    await page.goto("https://leaftaps.com/opentaps/control/main");

    //call the methods
    let loginObj = new loginPage(page);
    await loginObj.login();

})
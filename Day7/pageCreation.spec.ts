import test, { chromium } from "@playwright/test";

test("Test to verify page execution",async()=>{

    //create the browser
    let browser=await chromium.launch();

    //creating context
    let context=await browser.newContext();

    //create new page
    let page= await context.newPage();

    //launch the browser
    await page.goto("https://www.salesforce.com/in/");

    //wait to see the page opening --add timeout
    await page.waitForTimeout(5000);

})
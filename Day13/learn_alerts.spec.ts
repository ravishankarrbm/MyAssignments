import test from "@playwright/test";

test("test to learn alerts",async({page})=>{

    page.on("dialog",async(dialogAlert)=>{
       // console.log(dialogAlert.type());
        //console.log(dialogAlert.message());
        //dialogAlert.accept();
        /* if(dialogAlert.type()==="alert"){
            dialogAlert.accept();
        }
        else if(dialogAlert.type()==="prompt"){
            dialogAlert.accept("This is Ravi");
        }
        else if(dialogAlert.type()==="confirm"){
            dialogAlert.dismiss();
        } */
       switch(dialogAlert.type()){
        case "alert":
            await dialogAlert.accept();
            break;

        case "prompt":
             await dialogAlert.accept("This is Ravi");
             break;

        case "confirm":
            await dialogAlert.dismiss();
            break;
       }

    })

await page.goto("https://leafground.com/alert.xhtml");

//clicking simple alert
await page.locator("//h5[text()=' Alert (Simple Dialog)']/following-sibling::button/span[2]").click();

//clicking prompt alert
await page.locator("//h5[text()=' Alert (Prompt Dialog)']/following-sibling::button/span[2]").click();

//Clicking Confirm alert
await page.locator("//h5[text()=' Alert (Confirm Dialog)']/following-sibling::button/span[2]").click();

//clicking sweet alert
await page.locator("//h5[text()='Sweet Alert (Simple Dialog)']/following-sibling::button/span[2]").click();

//click dismiss button
await page.locator("//button[@id='j_idt88:j_idt98']/span[2]").click();

await page.waitForTimeout(5000);
})
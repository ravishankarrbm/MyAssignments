import { pageActions } from "./pageActions";

class Homepage implements pageActions{
    openPage(url: string): void {
        console.log("Navigate to: " + url);
    }
    getPageTitle(): string {
        return "Facebook – log in or sign up";
    }

}

const homePage = new Homepage();
homePage.openPage("https://www.facebook.com/");
const title = homePage.getPageTitle();
console.log("Page Title: " + title);
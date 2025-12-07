import {HomePage} from "../../pages/home.page";
import {Logger} from "../../pages/utilities/logger";
import {Page} from "@playwright/test";

export class HomePageDataLogger{

    //home page product data logger method
    async logHomePageProductData(page : Page){
        const homePage = new HomePage(page);
        console.log("Home page displayed product data:" + "\n");

        Logger.info("Home page displayed product name(s):" + await homePage.getHomePageProductName());
        Logger.info("Home page displayed product short description(s):" + await homePage.getHomePageProductShortDesc() + "\n");

    }

}
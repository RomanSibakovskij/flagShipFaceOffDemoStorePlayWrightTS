import {Page, expect} from "@playwright/test";

import {HomePage} from "../../pages/home.page";

export class HomePageWebElementAssert{

    //home page web element assert test method
    async isHomePageWebElementVisible(page : Page){
        const homePage = new HomePage(page);
        //main
        //assert the home page logo is visible
        await expect(homePage.homePageImgLogoElement).toBeVisible();
        //assert the home page title is visible
        await expect(homePage.homePageTitleElement).toBeVisible();
        //assert the home page subtitle is visible
        await expect(homePage.homePageSubtitleElement).toBeVisible();
        //assert the home page search input field is visible
        await expect(homePage.homePageSearchInputFieldElement).toBeVisible();
        //assert the home page search button is visible
        await expect(homePage.homePageSearchBtnElement).toBeVisible();
        //assert the home page show all button is visible
        await expect(homePage.homePageShowAllBtnElement).toBeVisible();
        //product table (list elements)
        //assert home page product images are visible (as a list)
        const homePageProductImgs = homePage.homePageProductImgElement;
        const homePageProductImgCount = await homePageProductImgs.count();
        for (let i = 0; i < homePageProductImgCount; i++) {
            await expect(homePageProductImgs.nth(i)).toBeVisible();
        }
        //assert home page product names are visible (as a list)
        const homePageProductNames = homePage.homePageProductNameElement;
        const homePageProductNameCount = await homePageProductNames.count();
        for (let i = 0; i < homePageProductNameCount; i++) {
            await expect(homePageProductNames.nth(i)).toBeVisible();
        }
        //assert home page product short descriptions are visible (as a list)
        const homePageProductShortDescriptions = homePage.homePageProductShortDescElement;
        const homePageProductShortDescriptionCount = await homePageProductShortDescriptions.count();
        for (let i = 0; i < homePageProductShortDescriptionCount; i++) {
            await expect(homePageProductShortDescriptions.nth(i)).toBeVisible();
        }
        //assert home page product vie more buttons are visible (as a list)
        const homePageProductViewMoreButtons = homePage.homePageProductViewMoreBtnElement;
        const homePageProductViewMoreButtonCount = await homePageProductViewMoreButtons.count();
        for (let i = 0; i < homePageProductViewMoreButtonCount; i++) {
            await expect(homePageProductViewMoreButtons.nth(i)).toBeVisible();
        }
    }

}
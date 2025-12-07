import {Page, expect} from "@playwright/test";

import {HomePage} from "../../pages/home.page";

export class HomePageTextElementAsserts {

    //home page text element assert test method
    async isHomePageTextElementAsExpected(page : Page){
        const homePage = new HomePage(page);
        //assert the home page title is as expected
        const homePageTitle = await homePage.getHomePageTitle();
        expect(homePageTitle).toBe("Browse, Search, View, Buy");
        //assert the home page subtitle is as expected
        const homePageSubtitle = await homePage.getHomePageSubtitle();
        expect(homePageSubtitle).toBe("Best place to browse, search, view details and purchase of top flagship phones\n" + "of the current time - FlagshipFaceOff");
        //assert the home page search button text is as expected
        const homePageSearchBtnText = await homePage.getHomePageSearchBtnText();
        expect(homePageSearchBtnText).toBe("Search");
        //assert the home page view more button text is as expected
        //assert home page category explore more link texts are as expected (as a list)
        const homePageViewMoreBtnTexts = await homePage.getHomePageProductViewMoreBtn();
        expect(homePageViewMoreBtnTexts.length).toBeGreaterThan(0);
        homePageViewMoreBtnTexts.forEach(text => {
            expect(text).toBe("View More");
        });
        //assert the home page show all button text is as expected
        const homePageShowAllBtnText = await homePage.getHomePageShowAllBtnText();
        expect(homePageShowAllBtnText).toBe("Show All");
    }

}
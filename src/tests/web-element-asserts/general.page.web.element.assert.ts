import {Page, expect} from "@playwright/test";

import{GeneralPage} from "../../pages/general.page";

export class GeneralPageWebElementAssert{

    //general page web element assert test method
    async isGeneralPageWebElementVisible(page : Page){
        const generalPage = new GeneralPage(page);
        //header
        //assert the header home page logo is visible
        await expect(generalPage.headerNavbarHomePageLogoElement).toBeVisible();
        //list elements
        //assert the header navbar links are visible (as a list)
        const headerNavbarLinks = generalPage.headerNavbarLinkElement;
        const headerNavbarLinkCount = await headerNavbarLinks.count();
        for (let i = 0; i < headerNavbarLinkCount; i++) {
            await expect(headerNavbarLinks.nth(i)).toBeVisible();
        }
        //footer
        //assert the footer copyright text is visible
        await expect(generalPage.footerCopyrightTextElement).toBeVisible();
    }

}
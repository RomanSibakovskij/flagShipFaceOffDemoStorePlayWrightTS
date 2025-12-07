import {Page, expect} from "@playwright/test";

import {GeneralPage} from "../../pages/general.page";

export class GeneralPageTextElementAssert {

    //general page text element assert test method
    async isGeneralPageTextElementAsExpected(page : Page){
        const generalPage = new GeneralPage(page);
        //header
        //assert the header home page logo link text is as expected
        const headerHomePageLogoLinkText = await generalPage.getHeaderHomePageLogoText();
        expect(headerHomePageLogoLinkText).toBe("FlagshipFaceOff");
        //list elements
        //assert header navbar link texts are as expected (as a list)
        const headerNavbarLinkTexts = await generalPage.getHeaderNavbarLinkText();
        const expectedHeaderNavbarLinkTexts = ["Home", "About", "0", ""];
        expect(headerNavbarLinkTexts).toEqual(expectedHeaderNavbarLinkTexts);
        //footer
        //assert the footer copyright text is as expected
        const footerCopyrightText = await generalPage.getFooterCopyrightText();
        expect(footerCopyrightText).toBe("Copyright © 2025 - All right reserved by FlagshipFaceOff Ltd");
    }

}
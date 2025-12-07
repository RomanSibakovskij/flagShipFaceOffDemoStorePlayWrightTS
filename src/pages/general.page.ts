
import {BasePage} from "./utilities/base.page";
import {Page, Locator} from "@playwright/test";

export class GeneralPage extends BasePage{

    //general page web elements (all elements have them)
    //header
    private readonly headerNavbarHomePageLogo : Locator;
    //list elements
    private readonly headerNavbarLinkElements : Locator;
    //footer
    private readonly footerCopyrightText : Locator;
    //alert element
    private readonly headerReactAlertBox : Locator;


    constructor(page : Page) {
        super(page);

        //header
        this.headerNavbarHomePageLogo = page.locator("//div[@class='navbar-start']/a");
        //list elements
        this.headerNavbarLinkElements = page.locator("//div[@class='navbar-end']/ul/li/a");
        //footer
        this.footerCopyrightText = page.locator("//footer/aside/p");
        //alert element
        this.headerReactAlertBox = page.locator(".go4109123758:nth-child(2)"); //div[@class='go4109123758']

    }

    //click set header navbar button method
    async clickSetHeaderNavbarBtn(index : number){await this.headerNavbarLinkElements.nth(index).click();}

    //general page text element getters
    //header
    async getHeaderHomePageLogoText() : Promise<string> {return await this.headerNavbarHomePageLogo.innerText();}
    //list elements
    async getHeaderNavbarLinkText() : Promise<Awaited<string>[]> {
        const elements = await this.headerNavbarLinkElements.all();
        return await Promise.all(
            elements.map(async (element) => {
                const text = await element.innerText();
                return text.trim();
            })
        );
    }
    //footer
    async getFooterCopyrightText() : Promise<string> {return await this.footerCopyrightText.innerText();}
    //alert element text getter
    async getHeaderReactAlertText() : Promise<string> {return await this.headerReactAlertBox.innerText();}

    //general page web element getters
    //header
    public get headerNavbarHomePageLogoElement(): Locator {return this.headerNavbarHomePageLogo;}
    //list elements
    public get headerNavbarLinkElement(): Locator {return this.headerNavbarLinkElements;}
    //footer
    public get footerCopyrightTextElement(): Locator {return this.footerCopyrightText;}

}
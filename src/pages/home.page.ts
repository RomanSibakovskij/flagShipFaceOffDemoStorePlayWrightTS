import {Page, Locator} from "@playwright/test";
import {BasePage} from "./utilities/base.page";

export class HomePage extends BasePage{

    //home page web elements
    //main
    private readonly homePageImgLogo : Locator;
    private readonly homePageTitle : Locator;
    private readonly homePageSubtitle : Locator;
    private readonly homePageSearchInputField : Locator;
    private readonly homePageSearchButton : Locator;
    private readonly homePageShowAllBtn : Locator;
    //product table (list elements)
    private readonly homePageProductImgElements : Locator;
    private readonly homePageProductNameElements : Locator;
    private readonly homePageProductShortDescElements : Locator;
    private readonly homePageProductViewMoreBtnElements : Locator;

    constructor(page : Page) {
        super(page);

        //main
        this.homePageImgLogo = page.locator("//div[@class='py-12'][1]/img");
        this.homePageTitle = page.locator("//div[@class='py-12'][1]//h1");
        this.homePageSubtitle = page.locator("//div[@class='py-12'][1]//p");
        this.homePageSearchInputField = page.locator("//div[@class='py-12'][1]//input");
        this.homePageSearchButton = page.locator("//div[@class='py-12'][1]//button");
        this.homePageShowAllBtn = page.locator("//div[@class='py-12'][2]/button");
        //product table (list elements)
        this.homePageProductImgElements = page.locator("//div[@class='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8']/div//img");
        this.homePageProductNameElements = page.locator("//div[@class='card-body']/h2");
        this.homePageProductShortDescElements = page.locator("//div[@class='card-body']/p");
        this.homePageProductViewMoreBtnElements = page.locator("//div[@class='card-body']//button");

    }

    //click "Show All" button method
    async clickShowAllBtn() : Promise<void>{await this.homePageShowAllBtn.click();}
    //click set product "View More" button method
    async clickSetProductViewMoreBtn(index: number) : Promise<void>{await this.homePageProductViewMoreBtnElements.nth(index).click();}

    //home page text element getters
    //main
    async getHomePageTitle() : Promise<string>{return await this.homePageTitle.innerText();}
    async getHomePageSubtitle() : Promise<string>{return await this.homePageSubtitle.innerText();}
    async getHomePageSearchBtnText() : Promise<string>{return await this.homePageSearchButton.innerText();}
    async getHomePageShowAllBtnText() : Promise<string>{return await this.homePageShowAllBtn.innerText();}
    //list elements
    async getHomePageProductViewMoreBtn() : Promise<Awaited<string>[]>{
        const elements = await this.homePageProductViewMoreBtnElements.all();
        return await Promise.all(
            elements.map(async (element) => {
                const text = await element.innerText();
                return text.trim();
            })
        );
    }

    //home page product data getters
    //product table (list elements)
    async getHomePageProductName() : Promise<Awaited<string>[]>{
        const elements = await this.homePageProductNameElements.all();
        return await Promise.all(
            elements.map(async (element) => {
                const text = await element.innerText();
                return text.trim();
            })
        );
    }
    async getHomePageProductShortDesc() : Promise<Awaited<string>[]>{
        const elements = await this.homePageProductShortDescElements.all();
        return await Promise.all(
            elements.map(async (element) => {
                const text = await element.innerText();
                return text.trim();
            })
        );
    }

    //home page web element getters
    //main
    public get homePageImgLogoElement(): Locator {return this.homePageImgLogo;}
    public get homePageTitleElement(): Locator {return this.homePageTitle;}
    public get homePageSubtitleElement(): Locator {return this.homePageSubtitle;}
    public get homePageSearchInputFieldElement(): Locator {return this.homePageSearchInputField;}
    public get homePageSearchBtnElement(): Locator {return this.homePageSearchButton;}
    public get homePageShowAllBtnElement(): Locator {return this.homePageShowAllBtn;}
    //product table (list elements)
    public get homePageProductImgElement(): Locator {return this.homePageProductImgElements;}
    public get homePageProductNameElement(): Locator {return this.homePageProductNameElements;}
    public get homePageProductShortDescElement(): Locator {return this.homePageProductShortDescElements;}
    public get homePageProductViewMoreBtnElement(): Locator {return this.homePageProductViewMoreBtnElements;}

}
import {BasePage} from "./utilities/base.page";
import {Page, Locator} from "@playwright/test";

export class ShopCartFavoritesPage extends BasePage{

    //shopping cart / favorites page web elements (they both use the same elements)
    //list elements
    private readonly shopCartFavoritesPageProductImgElements : Locator;
    private readonly shopCartFavoritesPageProductRemoveBtnElements : Locator;
    private readonly shopCartFavoritesPageProductNameElements : Locator;
    private readonly shopCartFavoritesPageProductShortDescElements : Locator;
    private readonly shopCartFavoritesPageProductViewMoreBtnElements : Locator;
    //empty shopping cart elements
    private readonly emptyShopCartFavoritesPageTitle : Locator;
    private readonly emptyShopCartFavoritesPageSubtitle : Locator;
    private readonly emptyShopCartFavoritesPageBrowsePhonesButton : Locator;

    constructor(page: Page) {
        super(page);

        this.shopCartFavoritesPageProductImgElements = page.locator("//div[@class='py-12']//img");
        this.shopCartFavoritesPageProductRemoveBtnElements = page.locator("//div[@class='py-12']//div[@class='bg-gray-900 p-3 ml-5 rounded-full hover:bg-gray-300 group  cursor-pointer hover:scale-105 absolute -top-5 -right-5']");
        this.shopCartFavoritesPageProductNameElements = page.locator("//div[@class='py-12']//h2");
        this.shopCartFavoritesPageProductShortDescElements = page.locator("//div[@class='card-body']/p");
        this.shopCartFavoritesPageProductViewMoreBtnElements = page.locator("//div[@class='card-actions justify-end']/a");
        //empty shopping cart / favorites page elements
        this.emptyShopCartFavoritesPageTitle = page.locator("//div[@class='py-24 text-center']/h1");
        this.emptyShopCartFavoritesPageSubtitle = page.locator("//div[@class='py-24 text-center']/p");
        this.emptyShopCartFavoritesPageBrowsePhonesButton = page.locator("//div[@class='py-24 text-center']/a");

    }

    //click set product "Remove" button
    async clickSetProductRemoveBtn(index : number): Promise<void>{await this.shopCartFavoritesPageProductRemoveBtnElements.nth(index).click();}

    //shopping cart / favorites page product data getters
    //list elements
    async getShopCartFavoritesPageProductName() : Promise<Awaited<string>[]>{
        const elements = await this.shopCartFavoritesPageProductNameElements.all();
        return await Promise.all(
            elements.map(async (element) => {
                const text = await element.innerText();
                return text.trim();
            })
        );
    }
    async getShopCartFavoritesPageProductShortDesc() : Promise<Awaited<string>[]>{
        const elements = await this.shopCartFavoritesPageProductShortDescElements.all();
        return await Promise.all(
            elements.map(async (element) => {
                const text = await element.innerText();
                return text.trim();
            })
        );
    }

    //shopping cart / favorites page text element getters
    //list elements
    async getShopCartFavoritesPageViewMoreBtnText() : Promise<Awaited<string>[]>{
        const elements = await this.shopCartFavoritesPageProductViewMoreBtnElements.all();
        return await Promise.all(
            elements.map(async (element) => {
                const text = await element.innerText();
                return text.trim();
            })
        );
    }
    //empty shopping cart / favorites page
    async getEmptyShoppingCartPageTitle(){return await this.emptyShopCartFavoritesPageTitle.innerText();}
    async getEmptyShoppingCartPageSubtitle(){return await this.emptyShopCartFavoritesPageSubtitle.innerText();}
    async getEmptyShoppingCartPageBrowsePhonesBtnText(){return await this.emptyShopCartFavoritesPageBrowsePhonesButton.innerText();}

    //shopping cart / favorites page web element getters
    public get shopCartFavoritesPageImgElement(): Locator{return this.shopCartFavoritesPageProductImgElements;}
    public get shopCartFavoritesPageRemoveBtnElement(): Locator{return this.shopCartFavoritesPageProductRemoveBtnElements;}
    public get shopCartFavoritesPageNameElement(): Locator{return this.shopCartFavoritesPageProductNameElements;}
    public get shopCartFavoritesPageShortDescElement(): Locator{return this.shopCartFavoritesPageProductShortDescElements;}
    public get shopCartFavoritesPageViewMoreBtnElement(): Locator{return this.shopCartFavoritesPageProductViewMoreBtnElements;}
    //empty shopping cart / favorites page elements
    public get emptyShopCartFavoritesPageTitleElement(): Locator{return this.emptyShopCartFavoritesPageTitle;}
    public get emptyShopCartFavoritesPageSubtitleElement(): Locator{return this.emptyShopCartFavoritesPageSubtitle;}
    public get emptyShopCartFavoritesPageBrowsePhonesBtnElement(): Locator{return this.emptyShopCartFavoritesPageBrowsePhonesButton;}

}
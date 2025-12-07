import {BasePage} from "./utilities/base.page";

import {Page, Locator} from "@playwright/test";

export class SingleProductPage extends BasePage{

    //single product page web elements
    //main
    private readonly singleProductPageMainImg : Locator;
    private readonly singleProductPageName : Locator;
    private readonly singleProductPageAddToCartBtn : Locator;
    private readonly singleProductPageAddToFavoritesBtn : Locator;
    //details section
    private readonly singleProductPageDetailsSectionTitle : Locator;
    private readonly singleProductPageDetailsBrandSubtext : Locator;
    private readonly singleProductPageDetailsBrand : Locator;
    private readonly singleProductPageDetailsModelSubtext : Locator;
    private readonly singleProductPageDetailsModel : Locator;
    private readonly singleProductPageDetailsStorageSubtext : Locator;
    private readonly singleProductPageDetailsStorage : Locator;
    private readonly singleProductPageDetailsPriceSubtext : Locator;
    private readonly singleProductPageDetailsPrice : Locator;
    private readonly singleProductPageDetailsCameraInfoSubtext : Locator;
    private readonly singleProductPageDetailsCameraInfo : Locator;
    private readonly singleProductPageDetailsDescriptionSubtext : Locator;
    private readonly singleProductPageDetailsDescription : Locator;

    constructor(page : Page) {
        super(page);

        //main
        this.singleProductPageMainImg = page.locator("//div[@class='w-full py-12']/img");
        this.singleProductPageName = page.locator("//div[@class='flex justify-between']/h1");
        this.singleProductPageAddToCartBtn = page.locator("//div[@class='space-x-2']/button[1]");
        this.singleProductPageAddToFavoritesBtn = page.locator("//div[@class='space-x-2']/button[2]");
        //details section
        this.singleProductPageDetailsSectionTitle = page.locator("//div[@class='space-y-4']/h2");
        this.singleProductPageDetailsBrandSubtext = page.locator("//div[@class='space-y-4']/p[1]/span");
        this.singleProductPageDetailsBrand = page.locator("//div[@class='space-y-4']/p[1]");
        this.singleProductPageDetailsModelSubtext = page.locator("//div[@class='space-y-4']/p[2]/span");
        this.singleProductPageDetailsModel = page.locator("//div[@class='space-y-4']/p[2]");
        this.singleProductPageDetailsStorageSubtext = page.locator("//div[@class='space-y-4']/div[1]/p");
        this.singleProductPageDetailsStorage = page.locator("//div[@class='space-y-4']/div[1]/div");
        this.singleProductPageDetailsPriceSubtext = page.locator("//div[@class='space-y-4']/div[2]/p");
        this.singleProductPageDetailsPrice = page.locator("//div[@class='space-y-4']/div[2]/div");
        this.singleProductPageDetailsCameraInfoSubtext = page.locator("//div[@class='space-y-4']/p[3]/span");
        this.singleProductPageDetailsCameraInfo = page.locator("//div[@class='space-y-4']/p[3]");
        this.singleProductPageDetailsDescriptionSubtext = page.locator("//div[@class='space-y-4']/p[4]/span");
        this.singleProductPageDetailsDescription = page.locator("//div[@class='space-y-4']/p[4]");

    }

    //click "Add to Cart" button method
    async clickAddToCartBtn(times : number = 0){await this.singleProductPageAddToCartBtn.click();}
    //click "Add to Favorites" button method
    async clickAddToFavoritesBtn(){await this.singleProductPageAddToFavoritesBtn.click();}

    //single product page data getters
    async getSingleProductPageName(){return await this.singleProductPageName.innerText();}
    //details section
    async getSingleProductPageDetailsBrand(){return await this.singleProductPageDetailsBrand.innerText();}
    async getSingleProductPageDetailsModel(){return await this.singleProductPageDetailsModel.innerText();}
    async getSingleProductPageDetailsStorage(){return await this.singleProductPageDetailsStorage.innerText();}
    async getSingleProductPageDetailsPrice(){return await this.singleProductPageDetailsPrice.innerText();}
    async getSingleProductPageDetailsCameraInfo(){return await this.singleProductPageDetailsBrand.innerText();}
    async getSingleProductPageDetailsDescription(){return await this.singleProductPageDetailsBrand.innerText();}


    //single product page text element getters
    //details section
    async getSingleProductPageDetailsSectionTitle(){return await this.singleProductPageDetailsSectionTitle.innerText();}
    async getSingleProductPageDetailsBrandSubtext(){return await this.singleProductPageDetailsBrandSubtext.innerText();}
    async getSingleProductPageDetailsModelSubtext(){return await this.singleProductPageDetailsModelSubtext.innerText();}
    async getSingleProductPageDetailsStorageSubtext(){return await this.singleProductPageDetailsStorageSubtext.innerText();}
    async getSingleProductPageDetailsPriceSubtext(){return await this.singleProductPageDetailsPriceSubtext.innerText();}
    async getSingleProductPageDetailsCameraInfoSubtext(){return await this.singleProductPageDetailsCameraInfoSubtext.innerText();}
    async getSingleProductPageDetailsDescriptionSubtext(){return await this.singleProductPageDetailsDescriptionSubtext.innerText();}

    //single product page web element getters
    public get singleProductPageMainImgElement() : Locator {return this.singleProductPageMainImg;}
    public get singleProductPageNameElement() : Locator {return this.singleProductPageName;}
    public get singleProductPageAddToCartBtnElement() : Locator {return this.singleProductPageAddToCartBtn;}
    public get singleProductPageAddToFavoritesBtnElement() : Locator {return this.singleProductPageAddToFavoritesBtn;}
    //details section
    public get singleProductPageDetailsSectionTitleElement() : Locator {return this.singleProductPageDetailsSectionTitle;}
    public get singleProductPageDetailsBrandSubtextElement() : Locator {return this.singleProductPageDetailsBrandSubtext;}
    public get singleProductPageDetailsBrandElement() : Locator {return this.singleProductPageDetailsBrand;}
    public get singleProductPageDetailsModelSubtextElement() : Locator {return this.singleProductPageDetailsModelSubtext;}
    public get singleProductPageDetailsModelElement() : Locator {return this.singleProductPageDetailsModel;}
    public get singleProductPageDetailsStorageSubtextElement() : Locator {return this.singleProductPageDetailsStorageSubtext;}
    public get singleProductPageDetailsStorageElement() : Locator {return this.singleProductPageDetailsStorage;}
    public get singleProductPageDetailsPriceSubtextElement() : Locator {return this.singleProductPageDetailsPriceSubtext;}
    public get singleProductPageDetailsPriceElement() : Locator {return this.singleProductPageDetailsPrice;}
    public get singleProductPageDetailsCameraInfoSubtextElement() : Locator {return this.singleProductPageDetailsCameraInfoSubtext;}
    public get singleProductPageDetailsCameraInfoElement() : Locator {return this.singleProductPageDetailsCameraInfo;}
    public get singleProductPageDetailsDescriptionSubtextElement() : Locator {return this.singleProductPageDetailsDescriptionSubtext;}
    public get singleProductPageDetailsDescriptionElement() : Locator {return this.singleProductPageDetailsDescription;}

}
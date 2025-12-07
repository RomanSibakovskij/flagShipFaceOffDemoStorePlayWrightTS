import {SingleProductPage} from "../../pages/single.product.page";

import {Page, expect} from "@playwright/test";

export class SingleProductPageWebElementAssert{

    //single product page web element assert test method
    async isSingleProductPageWebElementVisible(page : Page){
        const singleProductPage = new SingleProductPage(page);
        //assert the single product page main image is visible
        await expect(singleProductPage.singleProductPageMainImgElement).toBeVisible();
        //assert the single product page name is visible
        await expect(singleProductPage.singleProductPageNameElement).toBeVisible();
        //assert the single product page add to cart button is visible
        await expect(singleProductPage.singleProductPageAddToCartBtnElement).toBeVisible();
        //assert the single product page add to favorites is visible
        await expect(singleProductPage.singleProductPageAddToFavoritesBtnElement).toBeVisible();
        //details section
        //assert the single product page details section title is visible
        await expect(singleProductPage.singleProductPageDetailsSectionTitleElement).toBeVisible();
        //assert the single product page details brand subtext is visible
        await expect(singleProductPage.singleProductPageDetailsBrandSubtextElement).toBeVisible();
        //assert the single product page details brand is visible
        await expect(singleProductPage.singleProductPageDetailsBrandElement).toBeVisible();
        //assert the single product page details model subtext is visible
        await expect(singleProductPage.singleProductPageDetailsModelSubtextElement).toBeVisible();
        //assert the single product page details model is visible
        await expect(singleProductPage.singleProductPageDetailsModelElement).toBeVisible();
        //assert the single product page details storage subtext is visible
        await expect(singleProductPage.singleProductPageDetailsStorageSubtextElement).toBeVisible();
        //assert the single product page details storage is visible
        await expect(singleProductPage.singleProductPageDetailsStorageElement).toBeVisible();
        //assert the single product page details price subtext is visible
        await expect(singleProductPage.singleProductPageDetailsPriceSubtextElement).toBeVisible();
        //assert the single product page details price is visible
        await expect(singleProductPage.singleProductPageDetailsPriceElement).toBeVisible();
        //assert the single product page details camera info subtext is visible
        await expect(singleProductPage.singleProductPageDetailsCameraInfoSubtextElement).toBeVisible();
        //assert the single product page details camera info is visible
        await expect(singleProductPage.singleProductPageDetailsCameraInfoElement).toBeVisible();
        //assert the single product page details description subtext is visible
        await expect(singleProductPage.singleProductPageDetailsDescriptionSubtextElement).toBeVisible();
        //assert the single product page details description is visible
        await expect(singleProductPage.singleProductPageDetailsDescriptionElement).toBeVisible();
    }

}
import {SingleProductPage} from "../../pages/single.product.page";

import {Logger} from "../../pages/utilities/logger";

import {Page} from "@playwright/test";

export class SingleProductPageDataLogger{

    //single product page data logger method
    async logSingleProductPageProductData(page : Page){
        const singleProductPage = new SingleProductPage(page);
        console.log("Single product page displayed product data: " + "\n")

        Logger.info("Single product page name(product title): " + await singleProductPage.getSingleProductPageName());
        Logger.info("Single product page brand: " + await singleProductPage.getSingleProductPageDetailsBrand());
        Logger.info("Single product page model: " + await singleProductPage.getSingleProductPageDetailsModel());
        Logger.info("Single product page storage: " + await singleProductPage.getSingleProductPageDetailsStorage());
        Logger.info("Single product page price: " + await singleProductPage.getSingleProductPageDetailsPrice());
        Logger.info("Single product page camera info: " + await singleProductPage.getSingleProductPageDetailsCameraInfo());
        Logger.info("Single product page product description: " + await singleProductPage.getSingleProductPageDetailsDescription() + "\n");

    }

}
import {Page} from "@playwright/test";
import {ShopCartFavoritesPage} from "../../pages/shop.cart.favorites.page";
import {Logger} from "../../pages/utilities/logger";

export class ShopCartFavoritesPageDataLogger{

    //shopping cart / favorites page product data logger method (they both use the same logger)
    async logShopCartFavoritesPageProductData(page : Page){
        const shopCartFavoritesPage = new ShopCartFavoritesPage(page);
        console.log("Shopping cart / favorites page displayed product data: " + "\n");

        Logger.info("Shopping cart / favorites page displayed product name(s): " + await shopCartFavoritesPage.getShopCartFavoritesPageProductName());
        Logger.info("Shopping cart / favorites page displayed product short description(s): " + await shopCartFavoritesPage.getShopCartFavoritesPageProductShortDesc());

    }

}
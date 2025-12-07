import {Page, expect} from "@playwright/test";

import {ShopCartFavoritesPage} from "../../pages/shop.cart.favorites.page";

export class ShopCartFavoritesPageTextElementAssert{

    //shopping cart / favorites page text element assert test method (they both use the same elements)
    async isShopCartFavoritesPageTextElementAsExpected(page : Page){
        const shopCartFavoritesPage = new ShopCartFavoritesPage(page);
        //list elements
        //assert the shopping cart / favorites page view more buttons are visible (as a list)
        const shopCartFavoritesPageViewMoreBthTexts = await shopCartFavoritesPage.getShopCartFavoritesPageViewMoreBtnText();
        expect(shopCartFavoritesPageViewMoreBthTexts.length).toBeGreaterThan(0);
        shopCartFavoritesPageViewMoreBthTexts.forEach(text => {
            expect(text).toBe("View More");
        });
    }

    //empty shopping cart / favorites page text element assert test method (they both use the same elements)
    async isEmptyShopCartFavoritesPageTextElementAsExpected(page : Page){
        const shopCartFavoritesPage = new ShopCartFavoritesPage(page);
        //assert the empty shopping cart / favorites page title is as expected
        const emptyShopCartFavoritesPageTitle = await shopCartFavoritesPage.getEmptyShoppingCartPageTitle();
        expect(emptyShopCartFavoritesPageTitle).toBe("No Data Found!");
        //assert the empty shopping cart / favorites page subtitle is as expected
        const emptyShopCartFavoritesPageSubtitle = await shopCartFavoritesPage.getEmptyShoppingCartPageSubtitle();
        expect(emptyShopCartFavoritesPageSubtitle).toBe("Browse, Search Phones. Add to Cart, Favorites.");
        //assert the empty shopping cart / favorites page browse phones is as expected
        const emptyShopCartFavoritesPageBrowsePhonesBtnText = await shopCartFavoritesPage.getEmptyShoppingCartPageBrowsePhonesBtnText();
        expect(emptyShopCartFavoritesPageBrowsePhonesBtnText).toBe("Browse Phones");
    }

}
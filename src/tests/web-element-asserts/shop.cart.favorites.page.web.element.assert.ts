import {Page, expect} from "@playwright/test";

import {ShopCartFavoritesPage} from "../../pages/shop.cart.favorites.page";

export class ShopCartFavoritesPageWebElementAssert{

    //shopping cart / favorites page web element assert test method (they both use the same elements)
    async isShopCartFavoritesPageWebElementVisible(page : Page){
        const shopCartFavoritesPage = new ShopCartFavoritesPage(page);
        //list elements
        //assert the shopping cart / favorites page images are visible (as a list)
        const shopCartFavoritesPageImgs = shopCartFavoritesPage.shopCartFavoritesPageImgElement;
        const shopCartFavoritesPageImgCount = await shopCartFavoritesPageImgs.count();
        for (let i = 0; i < shopCartFavoritesPageImgCount; i++) {
            await expect(shopCartFavoritesPageImgs.nth(i)).toBeVisible();
        }
        //assert the shopping cart / favorites page remove buttons are visible (as a list)
        const shopCartFavoritesPageRemoveButtons = shopCartFavoritesPage.shopCartFavoritesPageRemoveBtnElement;
        const shopCartFavoritesPageRemoveBtnCount = await shopCartFavoritesPageRemoveButtons.count();
        for (let i = 0; i < shopCartFavoritesPageRemoveBtnCount; i++) {
            await expect(shopCartFavoritesPageRemoveButtons.nth(i)).toBeVisible();
        }
        //assert the shopping cart / favorites page names are visible (as a list)
        const shopCartFavoritesPageNames = shopCartFavoritesPage.shopCartFavoritesPageNameElement;
        const shopCartFavoritesPageNameCount = await shopCartFavoritesPageNames.count();
        for (let i = 0; i < shopCartFavoritesPageNameCount; i++) {
            await expect(shopCartFavoritesPageNames.nth(i)).toBeVisible();
        }
        //assert the shopping cart / favorites page short descriptions are visible (as a list)
        const shopCartFavoritesPageShortDescriptions = shopCartFavoritesPage.shopCartFavoritesPageShortDescElement;
        const shopCartFavoritesPageShortDescCount = await shopCartFavoritesPageShortDescriptions.count();
        for (let i = 0; i < shopCartFavoritesPageShortDescCount; i++) {
            await expect(shopCartFavoritesPageShortDescriptions.nth(i)).toBeVisible();
        }
        //assert the shopping cart / favorites page view more buttons are visible (as a list)
        const shopCartFavoritesPageViewMoreButtons = shopCartFavoritesPage.shopCartFavoritesPageViewMoreBtnElement;
        const shopCartFavoritesPageViewMoreBtnCount = await shopCartFavoritesPageViewMoreButtons.count();
        for (let i = 0; i < shopCartFavoritesPageViewMoreBtnCount; i++) {
            await expect(shopCartFavoritesPageViewMoreButtons.nth(i)).toBeVisible();
        }
    }

    //empty shopping cart / favorites page web element assert test method (they both use the same elements)
    async isEmptyShopCartFavoritesPageWebElementVisible(page : Page){
        const shopCartFavoritesPage = new ShopCartFavoritesPage(page);
        //assert the empty shopping cart / favorites page title is visible
        await expect(shopCartFavoritesPage.emptyShopCartFavoritesPageTitleElement).toBeVisible();
        //assert the empty shopping cart / favorites page subtitle is visible
        await expect(shopCartFavoritesPage.emptyShopCartFavoritesPageSubtitleElement).toBeVisible();
        //assert the empty shopping cart / favorites page browse phones button is visible
        await expect(shopCartFavoritesPage.emptyShopCartFavoritesPageBrowsePhonesBtnElement).toBeVisible();
    }

}
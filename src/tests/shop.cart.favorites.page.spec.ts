import {Page, test} from "@playwright/test";
import {TestMethods} from "./utlities/test.methods";

test.setTimeout(28000);

let testMethods: TestMethods;

test.beforeEach(async () => {
    testMethods = new TestMethods();
});

test.describe("Log Single Home Page Product In Shopping Cart Test", async () => {

    //Test 003 -> log single("Galaxy S25 Ultra") product in shopping cart test
    test("Log Single Home Page Product (Galaxy S25 Ultra) In Shopping Cart Test", async ({ page }: { page: Page }) => {
        //launch the page
        await page.goto('/');
        //add single product to cart test
        await testMethods.addSingleHomePageProductToCartTest(page);
        //log single("Galaxy S25 Ultra") product in shopping cart test
        await testMethods.logShopCartPageProductDataTest(page);
    });

});

test.describe("Log Multiple Home Page Products In Shopping Cart Test", async () => {

    //Test 003a -> log multiple home page ("iPhone 16 Pro Max", "Magic V3", "14 Ultra") products in shopping cart test
    test("Log Multiple Home Page Product (iPhone 16 Pro Max, Magic V3, 14 Ultra) In Shopping Cart Test", async ({ page }: { page: Page }) => {
        //launch the page
        await page.goto('/');
        //add multiple home page ("iPhone 16 Pro Max", "Magic V3", "14 Ultra") products to cart test
        await testMethods.addMultipleHomePageProductsToCartTest(page);
        //log multiple home page ("iPhone 16 Pro Max", "Magic V3", "14 Ultra") products in shopping cart test
        await testMethods.logShopCartPageProductDataTest(page);
    });

});

test.describe("Log Single Home Page Product In Favorites Page Test", async () => {

    //Test 004 -> log single home page ("Find N5") product in favorites page test
    test("Log Single Home Page Product (Find N5) In Favorites Page Test", async ({ page }: { page: Page }) => {
        //launch the page
        await page.goto('/');
        //add single home page ("Find N5") product to favorites test
        await testMethods.addSingleHomePageProductToFavoritesTest(page);
        //log single home page ("Find N5") product in favorites page test
        await testMethods.logFavoritesPageProductDataTest(page);
    });

});

test.describe("Log Multiple Home Page Products In Favorites Page Test", async () => {

    //Test 004a -> log multiple home page ("Galaxy Z Fold6", "OnePlus 13", "Pixel 9 Pro") products in favorites page test
    test("Log Multiple Home Page Product (Galaxy Z Fold6, OnePlus 13, Pixel 9 Pro) In Favorites Page Test", async ({ page }: { page: Page }) => {
        //launch the page
        await page.goto('/');
        //add multiple home page ("Galaxy Z Fold6", "OnePlus 13", "Pixel 9 Pro") products to favorites test
        await testMethods.addMultipleHomePageProductsToFavoritesTest(page);
        //log multiple home page ("Galaxy Z Fold6", "OnePlus 13", "Pixel 9 Pro") products in favorites page test
        await testMethods.logFavoritesPageProductDataTest(page);
    });

});

test.describe("Remove Single Home Page Product From Shopping Cart Test", async () => {

    //Test 005 -> remove single("Galaxy S25 Ultra") product from shopping cart test
    test("Remove Single Home Page Product (Galaxy S25 Ultra) From Shopping Cart Test", async ({ page }: { page: Page }) => {
        //launch the page
        await page.goto('/');
        //add single product to cart test
        await testMethods.addSingleHomePageProductToCartTest(page);
        //log single("Galaxy S25 Ultra") product in shopping cart test
        await testMethods.logShopCartPageProductDataTest(page);
        //remove single("Galaxy S25 Ultra") product from shopping cart test
        await testMethods.removeSingleProductFromShopCartPageTest(page);
    });

});

test.describe("Remove Set Home Page Products From Favorites Page Test", async () => {

    //Test 005a -> remove set home page ("OnePlus 13", "Pixel 9 Pro") products from favorites page test
    test("Remove Set Home Page Product (OnePlus 13, Pixel 9 Pro) From Favorites Page Test", async ({ page }: { page: Page }) => {
        //launch the page
        await page.goto('/');
        //add multiple home page ("Galaxy Z Fold6", "OnePlus 13", "Pixel 9 Pro") products to favorites test
        await testMethods.addMultipleHomePageProductsToFavoritesTest(page);
        //log multiple home page ("Galaxy Z Fold6", "OnePlus 13", "Pixel 9 Pro") products in favorites page test
        await testMethods.logFavoritesPageProductDataTest(page);
        //remove set home page ("OnePlus 13", "Pixel 9 Pro") products from favorites page test
        await testMethods.removeSetProductsFromFavoritesPageTest(page);
    });

});
import {Page, test} from "@playwright/test";
import {TestMethods} from "./utlities/test.methods";

test.setTimeout(25000);

let testMethods: TestMethods;

test.beforeEach(async () => {
    testMethods = new TestMethods();
});

test.describe("Add Single Home Page Product To Cart Tests", async () => {

    //Test 001 -> add single home page ("Galaxy S25 Ultra") product to cart test
    test("Add Single Home Page Product (Galaxy S25 Ultra) To Cart Test", async ({ page }: { page: Page }) => {
        //launch the page
        await page.goto('/');
        //add single home page ("Galaxy S25 Ultra") product to cart test
        await testMethods.addSingleHomePageProductToCartTest(page);
    });

    //Test 001a -> add single home page ("Galaxy S25 Ultra") product twice to cart test
    test("Add Single Home Page Product (Galaxy S25 Ultra) Twice To Cart Test", async ({ page }: { page: Page }) => {
        //launch the page
        await page.goto('/');
        //add single home page ("Galaxy S25 Ultra") product twice to cart test
        await testMethods.addSingleHomePageProductToCartTwiceTest(page);
    });

});

test.describe("Add Multiple Home Page Products To Cart Test", async () => {

    //Test 001b -> add multiple home page ("iPhone 16 Pro Max", "Magic V3", "14 Ultra") products to cart test
    test("Add Multiple Home Page Product (iPhone 16 Pro Max, Magic V3, 14 Ultra) To Cart Test", async ({ page }: { page: Page }) => {
        //launch the page
        await page.goto('/');
        //add multiple home page ("iPhone 16 Pro Max", "Magic V3", "14 Ultra") products to cart test
        await testMethods.addMultipleHomePageProductsToCartTest(page);
    });

});

test.describe("Add Single Home Page Product To Favorites Test", async () => {

    //Test 002 -> add single home page ("Find N5") product to favorites test
    test("Add Single Home Page Product (Find N5) To Favorites Test", async ({ page }: { page: Page }) => {
        //launch the page
        await page.goto('/');
        //add single home page ("Find N5") product to favorites test
        await testMethods.addSingleHomePageProductToFavoritesTest(page);
    });

});

test.describe("Add Multiple Home Page Products To Favorites Test", async () => {

    //Test 002a -> add multiple home page ("Galaxy Z Fold6", "OnePlus 13", "Pixel 9 Pro") products to favorites test
    test("Add Multiple Home Page Product (Galaxy Z Fold6, OnePlus 13, Pixel 9 Pro) To Favorites Test", async ({ page }: { page: Page }) => {
        //launch the page
        await page.goto('/');
        //add multiple home page ("Galaxy Z Fold6", "OnePlus 13", "Pixel 9 Pro") products to favorites test
        await testMethods.addMultipleHomePageProductsToFavoritesTest(page);
    });

});
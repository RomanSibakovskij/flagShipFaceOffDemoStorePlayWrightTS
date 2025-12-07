import {expect, Page} from "@playwright/test";

import {GeneralPage} from "../../pages/general.page";
import {HomePage} from "../../pages/home.page";
import {SingleProductPage} from "../../pages/single.product.page";
import {ShopCartFavoritesPage} from "../../pages/shop.cart.favorites.page";

import {GeneralPageWebElementAssert} from "../web-element-asserts/general.page.web.element.assert";
import {HomePageWebElementAssert} from "../web-element-asserts/home.page.web.element.assert";
import {SingleProductPageWebElementAssert} from "../web-element-asserts/single.product.page.web.element.assert";
import {ShopCartFavoritesPageWebElementAssert} from "../web-element-asserts/shop.cart.favorites.page.web.element.assert";

import {GeneralPageTextElementAssert} from "../text-element-asserts/general.page.text.element.assert";
import {HomePageTextElementAsserts} from "../text-element-asserts/home.page.text.element.asserts";
import {SingleProductPageTextElementAssert} from "../text-element-asserts/single.product.page.text.element.assert";
import {ShopCartFavoritesPageTextElementAssert} from "../text-element-asserts/shop.cart.favorites.page.text.element.assert";

import {HomePageDataLogger} from "../data-loggers/home.page.data.logger";
import {SingleProductPageDataLogger} from "../data-loggers/single.product.page.data.logger";
import {ShopCartFavoritesPageDataLogger} from "../data-loggers/shop.cart.favorites.page.data.logger";

export class TestMethods{

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    //add single home page product to cart tests

    //add single home page ("Galaxy S25 Ultra") product to cart test method
    async addSingleHomePageProductToCartTest(page : Page){
        const generalPage = new GeneralPage(page);
        const homePage = new HomePage(page);
        const generalPageWebElementAssert = new GeneralPageWebElementAssert();
        const homePageWebElementAssert = new HomePageWebElementAssert();
        const generalPageTextElementAssert = new GeneralPageTextElementAssert();
        const homePageTextElementAsserts = new HomePageTextElementAsserts();
        const singleProductPage = new SingleProductPage(page);
        const singleProductPageWebElementAssert = new SingleProductPageWebElementAssert();
        const singleProductPageTextElementAssert = new SingleProductPageTextElementAssert();
        const singleProductPageDataLogger = new SingleProductPageDataLogger();
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //home page web element assert test method
        await homePageWebElementAssert.isHomePageWebElementVisible(page);
        //general page text element assert test method
        await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //home page text element assert test method
        await homePageTextElementAsserts.isHomePageTextElementAsExpected(page);
        //capture screenshot of the home page display
        await page.screenshot({ path: "src/tests/screenshots/Home Page Display.png", fullPage: true });
        //click set product  ("Galaxy S25 Ultra") "View More" button
        await homePage.clickSetProductViewMoreBtn(1);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //general page text element assert test method
        await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //single product page web element assert
        await singleProductPageWebElementAssert.isSingleProductPageWebElementVisible(page);
        //single product page text element assert
        await singleProductPageTextElementAssert.isSingleProductPageTextElementAsExpected(page);
        //log single product page product data
        await singleProductPageDataLogger.logSingleProductPageProductData(page);
        //assert the user is on the correct product page
        const expectedProductPage = await singleProductPage.getSingleProductPageName();
        if (expectedProductPage !== "Galaxy S25 Ultra") {throw new Error(`The user is on the invalid single product page. Expected: Galaxy S25 Ultra, actual: ${expectedProductPage}`);}
        //capture screenshot of the set single product page display
        await page.screenshot({ path: "src/tests/screenshots/Single Product (Galaxy S25 Ultra) Page Display.png", fullPage: true });
        //click "Add to Cart" button
        await singleProductPage.clickAddToCartBtn();
        //await for smooth page load
        await page.waitForTimeout(1000);
        //assert the user gets an expected success message  (the element needs to have appropriate attributes for this assert to be operational)
        // const reactAlertBoxAddToCartSuccessMsg = await generalPage.getHeaderReactAlertText();
        // if(reactAlertBoxAddToCartSuccessMsg === "Your phone added to cart") {console.error(`The add to cart success message has been misspelled. Expected: Your phone has been added to cart, actual: ${reactAlertBoxAddToCartSuccessMsg}`)}
        // expect(reactAlertBoxAddToCartSuccessMsg).toBe("Your phone added to cart");
        //click header shopping cart button
        await generalPage.clickSetHeaderNavbarBtn(2);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //capture screenshot of the test result
        await page.screenshot({ path: "src/tests/screenshots/Add Single Product (Galaxy S25 Ultra) To Cart Test Result.png", fullPage: true });
    }

    //add single home page ("Galaxy S25 Ultra") product to cart twice test method
    async addSingleHomePageProductToCartTwiceTest(page : Page){
        const generalPage = new GeneralPage(page);
        const homePage = new HomePage(page);
        const generalPageWebElementAssert = new GeneralPageWebElementAssert();
        const homePageWebElementAssert = new HomePageWebElementAssert();
        const generalPageTextElementAssert = new GeneralPageTextElementAssert();
        const homePageTextElementAsserts = new HomePageTextElementAsserts();
        const singleProductPage = new SingleProductPage(page);
        const singleProductPageWebElementAssert = new SingleProductPageWebElementAssert();
        const singleProductPageTextElementAssert = new SingleProductPageTextElementAssert();
        const singleProductPageDataLogger = new SingleProductPageDataLogger();
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //home page web element assert test method
        await homePageWebElementAssert.isHomePageWebElementVisible(page);
        //general page text element assert test method
        await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //home page text element assert test method
        await homePageTextElementAsserts.isHomePageTextElementAsExpected(page);
        //capture screenshot of the home page display
        await page.screenshot({ path: "src/tests/screenshots/Home Page Display.png", fullPage: true });
        //click set product  ("Galaxy S25 Ultra") "View More" button
        await homePage.clickSetProductViewMoreBtn(1);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //general page text element assert test method
        await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //single product page web element assert
        await singleProductPageWebElementAssert.isSingleProductPageWebElementVisible(page);
        //single product page text element assert
        await singleProductPageTextElementAssert.isSingleProductPageTextElementAsExpected(page);
        //log single product page product data
        await singleProductPageDataLogger.logSingleProductPageProductData(page);
        //assert the user is on the correct product page
        const expectedProductPage = await singleProductPage.getSingleProductPageName();
        if (expectedProductPage !== "Galaxy S25 Ultra") {throw new Error(`The user is on the invalid single product page. Expected: Galaxy S25 Ultra, actual: ${expectedProductPage}`);}
        //capture screenshot of the set single product page display
        await page.screenshot({ path: "src/tests/screenshots/Single Product (Galaxy S25 Ultra) Page Display.png", fullPage: true });
        //click "Add to Cart" button
        await singleProductPage.clickAddToCartBtn();//Your phone added to cart
        //assert the user gets an expected error  (the element needs to have appropriate attributes for this assert to be operational)
        // const reactAlertBoxAddToCartSuccessMsg = await generalPage.getHeaderReactAlertText();
        // if(reactAlertBoxAddToCartSuccessMsg === "Your phone added to cart") {console.error(`The add to cart success message has been misspelled. Expected: Your phone has been added to cart, actual: ${reactAlertBoxAddToCartSuccessMsg}`)}
        // expect(reactAlertBoxAddToCartSuccessMsg).toBe("Your phone added to cart");
        //await for smooth page load
        await page.waitForTimeout(3600);
        //click "Add to Cart" button again
        await singleProductPage.clickAddToCartBtn(1);
        //assert the user gets an expected error message  (the element needs to have appropriate attributes for this assert to be operational)
        // const reactAlertBoxErrorMsg = await generalPage.getHeaderReactAlertText();
        // if(reactAlertBoxErrorMsg === "This phone is already exist to your cart") {console.error(`The error message has been misspelled. Expected: This phone already exists in your cart, actual: ${reactAlertBoxErrorMsg}`)}
        // expect(reactAlertBoxErrorMsg).toBe("This phone is already exist to your cart");
        //await for smooth page load
        await page.waitForTimeout(1000);
        //click header shopping cart button
        await generalPage.clickSetHeaderNavbarBtn(2);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //capture screenshot of the test result
        await page.screenshot({ path: "src/tests/screenshots/Add Single Product (Galaxy S25 Ultra) To Cart Twice Test Result.png", fullPage: true });
    }

    //add multiple home page products to cart test

    //add multiple home page ("iPhone 16 Pro Max", "Magic V3", "14 Ultra") products to cart test method
    async addMultipleHomePageProductsToCartTest(page : Page){
        const generalPage = new GeneralPage(page);
        const homePage = new HomePage(page);
        const generalPageWebElementAssert = new GeneralPageWebElementAssert();
        const homePageWebElementAssert = new HomePageWebElementAssert();
        const generalPageTextElementAssert = new GeneralPageTextElementAssert();
        const homePageTextElementAsserts = new HomePageTextElementAsserts();
        const singleProductPage = new SingleProductPage(page);
        const singleProductPageWebElementAssert = new SingleProductPageWebElementAssert();
        const singleProductPageTextElementAssert = new SingleProductPageTextElementAssert();
        const singleProductPageDataLogger = new SingleProductPageDataLogger();
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //home page web element assert test method
        await homePageWebElementAssert.isHomePageWebElementVisible(page);
        //general page text element assert test method
        await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //home page text element assert test method
        await homePageTextElementAsserts.isHomePageTextElementAsExpected(page);
        //click "Show All" button
        await homePage.clickShowAllBtn();
        //capture screenshot of the home page display
        await page.screenshot({ path: "src/tests/screenshots/Home Page Display.png", fullPage: true });
        //click set product  ("iPhone 16 Pro Max") "View More" button
        await homePage.clickSetProductViewMoreBtn(0);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //general page text element assert test method
        //await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //single product page web element assert
        await singleProductPageWebElementAssert.isSingleProductPageWebElementVisible(page);
        //single product page text element assert
        await singleProductPageTextElementAssert.isSingleProductPageTextElementAsExpected(page);
        //log single product page product data
        await singleProductPageDataLogger.logSingleProductPageProductData(page);
        //assert the user is on the correct product page
        const expectedProductPage = await singleProductPage.getSingleProductPageName();
        if (expectedProductPage !== "iPhone 16 Pro Max") {throw new Error(`The user is on the invalid single product page. Expected: iPhone 16 Pro Max, actual: ${expectedProductPage}`);}
        //capture screenshot of the set single product page display
        await page.screenshot({ path: "src/tests/screenshots/Single Product (iPhone 16 Pro Max) Page Display.png", fullPage: true });
        //click "Add to Cart" button
        await singleProductPage.clickAddToCartBtn();
        //await for smooth page load
        await page.waitForTimeout(1000);
        //assert the user gets an expected success message
        const reactAlertBoxAddToCartSuccessMsg = await generalPage.getHeaderReactAlertText();
        if(reactAlertBoxAddToCartSuccessMsg === "Your phone added to cart") {console.error(`The add to cart success message has been misspelled. Expected: Your phone has been added to cart, actual: ${reactAlertBoxAddToCartSuccessMsg}`)}
        expect(reactAlertBoxAddToCartSuccessMsg).toBe("Your phone added to cart");
        //click header home button
        await generalPage.clickSetHeaderNavbarBtn(0);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //click set product  ("Magic V3") "View More" button
        await homePage.clickSetProductViewMoreBtn(2);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //general page text element assert test method
        //await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //single product page web element assert
        await singleProductPageWebElementAssert.isSingleProductPageWebElementVisible(page);
        //single product page text element assert
        await singleProductPageTextElementAssert.isSingleProductPageTextElementAsExpected(page);
        //log single product page product data
        await singleProductPageDataLogger.logSingleProductPageProductData(page);
        //assert the user is on the correct product page
        const expectedSecondProductPage = await singleProductPage.getSingleProductPageName();
        if (expectedSecondProductPage !== "Magic V3") {throw new Error(`The user is on the invalid single product page. Expected: Magic V3, actual: ${expectedSecondProductPage}`);}
        //capture screenshot of the set single product page display
        await page.screenshot({ path: "src/tests/screenshots/Single Product (Magic V3) Page Display.png", fullPage: true });
        //click "Add to Cart" button
        await singleProductPage.clickAddToCartBtn();
        //await for smooth page load
        await page.waitForTimeout(1000);
        //assert the user gets an expected success message
        const reactAlertBoxAddToCart2SuccessMsg = await generalPage.getHeaderReactAlertText();
        if(reactAlertBoxAddToCart2SuccessMsg === "Your phone added to cart") {console.error(`The add to cart success message has been misspelled. Expected: Your phone has been added to cart, actual: ${reactAlertBoxAddToCartSuccessMsg}`)}
        expect(reactAlertBoxAddToCart2SuccessMsg).toBe("Your phone added to cart");
        //click header home button
        await generalPage.clickSetHeaderNavbarBtn(0);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //click set product  ("14 Ultra") "View More" button
        await homePage.clickSetProductViewMoreBtn(3);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //general page text element assert test method
        //await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //single product page web element assert
        await singleProductPageWebElementAssert.isSingleProductPageWebElementVisible(page);
        //single product page text element assert
        await singleProductPageTextElementAssert.isSingleProductPageTextElementAsExpected(page);
        //log single product page product data
        await singleProductPageDataLogger.logSingleProductPageProductData(page);
        //assert the user is on the correct product page
        const expectedThirdProductPage = await singleProductPage.getSingleProductPageName();
        if (expectedThirdProductPage !== "14 Ultra") {throw new Error(`The user is on the invalid single product page. Expected: 14 Ultra, actual: ${expectedThirdProductPage}`);}
        //capture screenshot of the set single product page display
        await page.screenshot({ path: "src/tests/screenshots/Single Product (14 Ultra) Page Display.png", fullPage: true });
        //click "Add to Cart" button
        await singleProductPage.clickAddToCartBtn();
        //await for smooth page load
        await page.waitForTimeout(1000);
        //assert the user gets an expected success message (the element needs to have appropriate attributes for this assert to be operational)
        // const reactAlertBoxAddToCart3SuccessMsg = await generalPage.getHeaderReactAlertText();
        // if(reactAlertBoxAddToCart3SuccessMsg === "Your phone added to cart") {console.error(`The add to cart success message has been misspelled. Expected: Your phone has been added to cart, actual: ${reactAlertBoxAddToCartSuccessMsg}`)}
        // expect(reactAlertBoxAddToCart3SuccessMsg).toBe("Your phone added to cart");
        //click header shopping cart button
        await generalPage.clickSetHeaderNavbarBtn(2);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //capture screenshot of the test result
        await page.screenshot({ path: "src/tests/screenshots/Add Multiple Products (iPhone 16 Pro Max, Magic V3, 14 Ultra) To Cart Test Result.png", fullPage: true });
    }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    //add single home page product to favorites test

    //add single home page ("Find N5") product to favorites test method
    async addSingleHomePageProductToFavoritesTest(page : Page){
        const generalPage = new GeneralPage(page);
        const homePage = new HomePage(page);
        const generalPageWebElementAssert = new GeneralPageWebElementAssert();
        const homePageWebElementAssert = new HomePageWebElementAssert();
        const generalPageTextElementAssert = new GeneralPageTextElementAssert();
        const homePageTextElementAsserts = new HomePageTextElementAsserts();
        const singleProductPage = new SingleProductPage(page);
        const singleProductPageWebElementAssert = new SingleProductPageWebElementAssert();
        const singleProductPageTextElementAssert = new SingleProductPageTextElementAssert();
        const singleProductPageDataLogger = new SingleProductPageDataLogger();
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //home page web element assert test method
        await homePageWebElementAssert.isHomePageWebElementVisible(page);
        //general page text element assert test method
        await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //home page text element assert test method
        await homePageTextElementAsserts.isHomePageTextElementAsExpected(page);
        //capture screenshot of the home page display
        await page.screenshot({ path: "src/tests/screenshots/Home Page Display.png", fullPage: true });
        //click set product  ("Find N5") "View More" button
        await homePage.clickSetProductViewMoreBtn(5);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //general page text element assert test method
        await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //single product page web element assert
        await singleProductPageWebElementAssert.isSingleProductPageWebElementVisible(page);
        //single product page text element assert
        await singleProductPageTextElementAssert.isSingleProductPageTextElementAsExpected(page);
        //log single product page product data
        await singleProductPageDataLogger.logSingleProductPageProductData(page);
        //assert the user is on the correct product page
        const expectedProductPage = await singleProductPage.getSingleProductPageName();
        if (expectedProductPage !== "Find N5") {throw new Error(`The user is on the invalid single product page. Expected: Find N5, actual: ${expectedProductPage}`);}
        //capture screenshot of the set single product page display
        await page.screenshot({ path: "src/tests/screenshots/Single Product (Find N5) Page Display.png", fullPage: true });
        //click "Add to Favorites" button
        await singleProductPage.clickAddToFavoritesBtn();
        //await for smooth page load
        await page.waitForTimeout(1000);
        //assert the user gets an expected success message  (the element needs to have appropriate attributes for this assert to be operational)
        // const reactAlertBoxAddToFavoritesSuccessMsg = await generalPage.getHeaderReactAlertText();
        // if(reactAlertBoxAddToFavoritesSuccessMsg === "Your phone added to favorites") {console.error(`The add to cart success message has been misspelled. Expected: Your phone has been added to favorites, actual: ${reactAlertBoxAddToFavoritesSuccessMsg}`)}
        // expect(reactAlertBoxAddToFavoritesSuccessMsg).toBe("Your phone added to favorites");
        //click header favorites list button
        await generalPage.clickSetHeaderNavbarBtn(3);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //capture screenshot of the test result
        await page.screenshot({ path: "src/tests/screenshots/Add Single Product (Find N5) To Favorites Test Result.png", fullPage: true });
    }

    //add multiple home page products to favorites test

    //add multiple home page ("Galaxy Z Fold6", "OnePlus 13", "Pixel 9 Pro") products to favorites test method
    async addMultipleHomePageProductsToFavoritesTest(page : Page){
        const generalPage = new GeneralPage(page);
        const homePage = new HomePage(page);
        const generalPageWebElementAssert = new GeneralPageWebElementAssert();
        const homePageWebElementAssert = new HomePageWebElementAssert();
        const generalPageTextElementAssert = new GeneralPageTextElementAssert();
        const homePageTextElementAsserts = new HomePageTextElementAsserts();
        const singleProductPage = new SingleProductPage(page);
        const singleProductPageWebElementAssert = new SingleProductPageWebElementAssert();
        const singleProductPageTextElementAssert = new SingleProductPageTextElementAssert();
        const singleProductPageDataLogger = new SingleProductPageDataLogger();
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //home page web element assert test method
        await homePageWebElementAssert.isHomePageWebElementVisible(page);
        //general page text element assert test method
        await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //home page text element assert test method
        await homePageTextElementAsserts.isHomePageTextElementAsExpected(page);
        //click "Show All" button
        await homePage.clickShowAllBtn();
        //capture screenshot of the home page display
        await page.screenshot({ path: "src/tests/screenshots/Home Page Display.png", fullPage: true });
        //click set product  ("Galaxy Z Fold6") "View More" button
        await homePage.clickSetProductViewMoreBtn(6);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //general page text element assert test method
        //await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //single product page web element assert
        await singleProductPageWebElementAssert.isSingleProductPageWebElementVisible(page);
        //single product page text element assert
        await singleProductPageTextElementAssert.isSingleProductPageTextElementAsExpected(page);
        //log single product page product data
        await singleProductPageDataLogger.logSingleProductPageProductData(page);
        //assert the user is on the correct product page
        const expectedProductPage = await singleProductPage.getSingleProductPageName();
        if (expectedProductPage !== "Galaxy Z Fold6") {throw new Error(`The user is on the invalid single product page. Expected: Galaxy Z Fold6, actual: ${expectedProductPage}`);}
        //capture screenshot of the set single product page display
        await page.screenshot({ path: "src/tests/screenshots/Single Product (Galaxy Z Fold6) Page Display.png", fullPage: true });
        //click "Add to Favorites" button
        await singleProductPage.clickAddToFavoritesBtn();
        //await for smooth page load
        await page.waitForTimeout(1000);
        //assert the user gets an expected success message  (the element needs to have appropriate attributes for this assert to be operational)
        // const reactAlertBoxAddToFavoritesSuccessMsg = await generalPage.getHeaderReactAlertText();
        // if(reactAlertBoxAddToFavoritesSuccessMsg === "Your phone added to favorites") {console.error(`The add to cart success message has been misspelled. Expected: Your phone has been added to favorites, actual: ${reactAlertBoxAddToFavoritesSuccessMsg}`)}
        // expect(reactAlertBoxAddToFavoritesSuccessMsg).toBe("Your phone added to favorites");
        //click header home button
        await generalPage.clickSetHeaderNavbarBtn(0);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //click "Show All" button
        await homePage.clickShowAllBtn();
        //click set product  ("OnePlus 13") "View More" button
        await homePage.clickSetProductViewMoreBtn(7);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //general page text element assert test method
        //await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //single product page web element assert
        await singleProductPageWebElementAssert.isSingleProductPageWebElementVisible(page);
        //single product page text element assert
        await singleProductPageTextElementAssert.isSingleProductPageTextElementAsExpected(page);
        //log single product page product data
        await singleProductPageDataLogger.logSingleProductPageProductData(page);
        //assert the user is on the correct product page
        const expectedSecondProductPage = await singleProductPage.getSingleProductPageName();
        if (expectedSecondProductPage !== "OnePlus 13") {throw new Error(`The user is on the invalid single product page. Expected: OnePlus 13, actual: ${expectedSecondProductPage}`);}
        //capture screenshot of the set single product page display
        await page.screenshot({ path: "src/tests/screenshots/Single Product (OnePlus 13) Page Display.png", fullPage: true });
        //click "Add to Favorites" button
        await singleProductPage.clickAddToFavoritesBtn();
        //await for smooth page load
        await page.waitForTimeout(1000);
        //assert the user gets an expected success message  (the element needs to have appropriate attributes for this assert to be operational)
        // const reactAlertBoxAddToFavorites2SuccessMsg = await generalPage.getHeaderReactAlertText();
        // if(reactAlertBoxAddToFavorites2SuccessMsg === "Your phone added to favorites") {console.error(`The add to cart success message has been misspelled. Expected: Your phone has been added to favorites, actual: ${reactAlertBoxAddToFavoritesSuccessMsg}`)}
        // expect(reactAlertBoxAddToFavorites2SuccessMsg).toBe("Your phone added to favorites");
        //click header home button
        await generalPage.clickSetHeaderNavbarBtn(0);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //click "Show All" button
        await homePage.clickShowAllBtn();
        //click set product  ("Pixel 9 Pro") "View More" button
        await homePage.clickSetProductViewMoreBtn(8);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //general page text element assert test method
        //await generalPageTextElementAssert.isGeneralPageTextElementAsExpected(page);
        //single product page web element assert
        await singleProductPageWebElementAssert.isSingleProductPageWebElementVisible(page);
        //single product page text element assert
        await singleProductPageTextElementAssert.isSingleProductPageTextElementAsExpected(page);
        //log single product page product data
        await singleProductPageDataLogger.logSingleProductPageProductData(page);
        //assert the user is on the correct product page
        const expectedThirdProductPage = await singleProductPage.getSingleProductPageName();
        if (expectedThirdProductPage !== "Pixel 9 Pro") {throw new Error(`The user is on the invalid single product page. Expected: Pixel 9 Pro, actual: ${expectedThirdProductPage}`);}
        //capture screenshot of the set single product page display
        await page.screenshot({ path: "src/tests/screenshots/Single Product (Pixel 9 Pro) Page Display.png", fullPage: true });
        //click "Add to Favorites" button
        await singleProductPage.clickAddToFavoritesBtn();
        //await for smooth page load
        await page.waitForTimeout(1000);
        //assert the user gets an expected success message  (the element needs to have appropriate attributes for this assert to be operational)
        // const reactAlertBoxAddToFavorites3SuccessMsg = await generalPage.getHeaderReactAlertText();
        // if(reactAlertBoxAddToFavorites3SuccessMsg === "Your phone added to favorites") {console.error(`The add to cart success message has been misspelled. Expected: Your phone has been added to favorites, actual: ${reactAlertBoxAddToFavoritesSuccessMsg}`)}
        // expect(reactAlertBoxAddToFavorites3SuccessMsg).toBe("Your phone added to favorites");
        //click header favorites button
        await generalPage.clickSetHeaderNavbarBtn(3);
        //await for smooth page load
        await page.waitForTimeout(2000);
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //capture screenshot of the test result
        await page.screenshot({ path: "src/tests/screenshots/Add Multiple Products (Galaxy Z Fold6, OnePlus 13, Pixel 9 Pro) To Favorites Test Result.png", fullPage: true });
    }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    //log product(s) in shopping cart / favorites page tests

    //log product(s) in shopping cart page test method
    async logShopCartPageProductDataTest(page: Page){
        const generalPageWebElementAssert = new GeneralPageWebElementAssert();
        const shopCartFavoritesPageWebElementAssert = new ShopCartFavoritesPageWebElementAssert();
        const shopCartFavoritesPageTextElementAssert = new ShopCartFavoritesPageTextElementAssert();
        const shopCartFavoritesPageDataLogger = new ShopCartFavoritesPageDataLogger();
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //shopping cart / favorites page web element assert
        await shopCartFavoritesPageWebElementAssert.isShopCartFavoritesPageWebElementVisible(page);
        //shopping cart / favorites page text element assert
        await shopCartFavoritesPageTextElementAssert.isShopCartFavoritesPageTextElementAsExpected(page);
        //log shopping cart / favorites page product data
        await shopCartFavoritesPageDataLogger.logShopCartFavoritesPageProductData(page);
        //capture screenshot of the shopping cart page display
        await page.screenshot({ path: "src/tests/screenshots/Shopping Cart Page Display.png", fullPage: true });
    }

    //log product(s) in favorites page test method
    async logFavoritesPageProductDataTest(page: Page){
        const generalPageWebElementAssert = new GeneralPageWebElementAssert();
        const shopCartFavoritesPageWebElementAssert = new ShopCartFavoritesPageWebElementAssert();
        const shopCartFavoritesPageTextElementAssert = new ShopCartFavoritesPageTextElementAssert();
        const shopCartFavoritesPageDataLogger = new ShopCartFavoritesPageDataLogger();
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //shopping cart / favorites page web element assert
        await shopCartFavoritesPageWebElementAssert.isShopCartFavoritesPageWebElementVisible(page);
        //shopping cart / favorites page text element assert
        await shopCartFavoritesPageTextElementAssert.isShopCartFavoritesPageTextElementAsExpected(page);
        //log shopping cart / favorites page product data
        await shopCartFavoritesPageDataLogger.logShopCartFavoritesPageProductData(page);
        //capture screenshot of the shopping cart page display
        await page.screenshot({ path: "src/tests/screenshots/Favorites Cart Page Display.png", fullPage: true });
    }

    //remove product from shopping cart / favorites page tests

    //remove single product from shopping cart page test method
    async removeSingleProductFromShopCartPageTest(page: Page){
        const generalPageWebElementAssert = new GeneralPageWebElementAssert();
        const shopCartFavoritesPage = new ShopCartFavoritesPage(page);
        const shopCartFavoritesPageWebElementAssert = new ShopCartFavoritesPageWebElementAssert();
        const shopCartFavoritesPageTextElementAssert = new ShopCartFavoritesPageTextElementAssert();
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //shopping cart / favorites page web element assert
        await shopCartFavoritesPageWebElementAssert.isShopCartFavoritesPageWebElementVisible(page);
        //shopping cart / favorites page text element assert
        await shopCartFavoritesPageTextElementAssert.isShopCartFavoritesPageTextElementAsExpected(page);
        //capture screenshot of the shopping cart page display
        await page.screenshot({ path: "src/tests/screenshots/Shopping Cart Page Display Before Product Removal.png", fullPage: true });
        //click set product remove button
        await shopCartFavoritesPage.clickSetProductRemoveBtn(0);
        //empty shopping cart / favorites page web element assert
        await shopCartFavoritesPageWebElementAssert.isEmptyShopCartFavoritesPageWebElementVisible(page);
        //empty shopping cart / favorites page text element assert
        await shopCartFavoritesPageTextElementAssert.isEmptyShopCartFavoritesPageTextElementAsExpected(page);
        //capture screenshot of the test result
        await page.screenshot({ path: "src/tests/screenshots/Remove Single Product From Shopping Cart Test Result.png", fullPage: true });
    }

    //remove set products ("OnePlus 13", "Pixel 9 Pro") from favorites page test method
    async removeSetProductsFromFavoritesPageTest(page: Page){
        const generalPageWebElementAssert = new GeneralPageWebElementAssert();
        const shopCartFavoritesPage = new ShopCartFavoritesPage(page);
        const shopCartFavoritesPageWebElementAssert = new ShopCartFavoritesPageWebElementAssert();
        const shopCartFavoritesPageTextElementAssert = new ShopCartFavoritesPageTextElementAssert();
        const shopCartFavoritesPageDataLogger = new ShopCartFavoritesPageDataLogger();
        //general page web element assert test method
        await generalPageWebElementAssert.isGeneralPageWebElementVisible(page);
        //shopping cart / favorites page web element assert
        await shopCartFavoritesPageWebElementAssert.isShopCartFavoritesPageWebElementVisible(page);
        //shopping cart / favorites page text element assert
        await shopCartFavoritesPageTextElementAssert.isShopCartFavoritesPageTextElementAsExpected(page);
        //capture screenshot of the favorites page display
        await page.screenshot({ path: "src/tests/screenshots/Favorites Page Display Before Product Removal.png", fullPage: true });
        //click set product (OnePlus 13) remove button
        await shopCartFavoritesPage.clickSetProductRemoveBtn(1);
        //log shopping cart / favorites page product data after first product removal
        await shopCartFavoritesPageDataLogger.logShopCartFavoritesPageProductData(page);
        //capture screenshot of the favorites page display after set product (OnePlus 13) removal
        await page.screenshot({ path: "src/tests/screenshots/Favorites Page Display After Set Product (OnePlus 13) Removal.png", fullPage: true });
        //click set product (Pixel 9 Pro) remove button
        await shopCartFavoritesPage.clickSetProductRemoveBtn(1);
        //log shopping cart / favorites page product data after second product removal
        await shopCartFavoritesPageDataLogger.logShopCartFavoritesPageProductData(page);
        //capture screenshot of the test result
        await page.screenshot({ path: "src/tests/screenshots/Remove Set Products (OnePlus 13, Pixel 9 Pro) From Favorites Page Test Result.png", fullPage: true });
    }

}
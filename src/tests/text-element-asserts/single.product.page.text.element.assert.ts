import {SingleProductPage} from "../../pages/single.product.page";

import {Page, expect} from "@playwright/test";

export class SingleProductPageTextElementAssert{

    //single product page text element assert test method
    async isSingleProductPageTextElementAsExpected(page: Page){
        const singleProductPage = new SingleProductPage(page);
        //assert the single product page details section title is as expected
        const singleProductPageDetailsSectionTitle = await singleProductPage.getSingleProductPageDetailsSectionTitle();
        expect(singleProductPageDetailsSectionTitle).toBe("Details:");
        //assert the single product page details section brand subtext is as expected
        const singleProductPageDetailsBrandSubtext = await singleProductPage.getSingleProductPageDetailsBrandSubtext();
        expect(singleProductPageDetailsBrandSubtext).toBe("Brand:");
        //assert the single product page details section model subtext is as expected
        const singleProductPageDetailsModelSubtext = await singleProductPage.getSingleProductPageDetailsModelSubtext();
        expect(singleProductPageDetailsModelSubtext).toBe("Model:");
        //assert the single product page details section storage subtext is as expected
        const singleProductPageDetailsStorageSubtext = await singleProductPage.getSingleProductPageDetailsStorageSubtext();
        expect(singleProductPageDetailsStorageSubtext).toBe("Storage:");
        //assert the single product page details section price subtext is as expected
        const singleProductPageDetailsPriceSubtext = await singleProductPage.getSingleProductPageDetailsPriceSubtext();
        expect(singleProductPageDetailsPriceSubtext).toBe("Price:");
        //assert the single product page details section camera info subtext is as expected
        const singleProductPageDetailsCameraInfoSubtext = await singleProductPage.getSingleProductPageDetailsCameraInfoSubtext();
        expect(singleProductPageDetailsCameraInfoSubtext).toBe("Camera Info:");
        //assert the single product page details section description subtext is as expected
        const singleProductPageDetailsDescriptionSubtext = await singleProductPage.getSingleProductPageDetailsDescriptionSubtext();
        expect(singleProductPageDetailsDescriptionSubtext).toBe("Description:");
    }

}
import { Page } from "@playwright/test";

export class BasePage {

    constructor(protected page: Page) {}

    // async click(selector: string): Promise<void> {
    //     await this.page.locator(selector).click();
    // }

}
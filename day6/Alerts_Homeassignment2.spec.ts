import {expect, test} from "@playwright/test";

test("Alerts homeassignment", async ({page}) => {

    await page.goto("https://www.leafground.com/alert.xhtml");

    // Register event listener
    page.once('dialog', async (alert) => {

        let alertType = alert.type();
        console.log(alertType);

        expect(alertType).toBe("prompt");

        await alert.accept("Playwright");

    });

    // Trigger the prompt
    await page.locator("//button[@id='j_idt88:j_idt104']").click();

});
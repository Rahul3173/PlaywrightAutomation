import {test,expect} from "@playwright/test";

test("Playwright input & assertion practice",async ({page})=>{
    await page.goto("https://leafground.com/input.xhtml")

    // Checking Disablility
    let disabled_box=page.getByRole("textbox",{name:"Disabled"})
    await expect(disabled_box).toBeDisabled()

    //Checking Editability
    let Editability=page.locator("//input[@placeholder='Babu Manickam']")
    await expect(Editability).toBeEditable()
    test.setTimeout(60000);
    await Editability.fill("Rahul P")

    //Soft aassertion
    let Disablility=page.locator("//input[@placeholder='Babu Manickam']")
    await expect.soft(Disablility).toBeDisabled()

    //Clearing a text and entering new value
    let new_text=page.locator("//input[@value='Can you clear me, please?']")
    await new_text.clear()
    test.setTimeout(60000);
    await new_text.fill("Just clearing things out")




})
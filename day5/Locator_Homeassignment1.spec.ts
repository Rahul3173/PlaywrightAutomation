import {test,expect} from "@playwright/test"

test.use({
    storageState:'Data/sflogin.json'
})

test("Locator Assignment 1-Create Lead",async ({page})=>{

    await page.goto("https://orgfarm-2d07b9bea0-dev-ed.develop.lightning.force.com/lightning/page/home")

    await page.getByRole("button",{name:"App Launcher"}).click()

    await page.getByRole("button",{name:"View All Applications"}).click()

    await page.getByRole("button",{name:"To reorder, grab Sales, and press spacebar."}).waitFor()
    await page.getByRole("button",{name:"To reorder, grab Sales, and press spacebar."}).click()

    await page.getByRole("link",{name:"Leads"}).click()

    await page.getByRole("button",{name:"New"}).click()


    await page.getByRole("textbox",{name:"First Name"}).fill("Rahul")

    await page.getByRole("combobox",{name:"Salutation"}).click()

    // Select the required dropdown option here

    await page.getByPlaceholder("Last Name").fill("P")

    await page.getByRole("textbox",{name:"Company"}).fill("TestLeaf")

    await page.getByRole("button",{name:"Save",exact:true}).click()

    let Lead_name=page.locator("//slot[@name='primaryField']")

    await expect(Lead_name).toHaveText("Rahul P")

})
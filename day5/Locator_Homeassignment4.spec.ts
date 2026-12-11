import {test,expect} from "@playwright/test";
test.use({
    storageState:'Data/sflogin.json'
})
test("learn Locators- Edit Individuals",async ({page})=>{
    await page.goto("https://orgfarm-2d07b9bea0-dev-ed.develop.lightning.force.com/lightning/page/home")
    await page.getByRole("button",{name:"App Launcher"}).click()
    await page.getByRole("button",{name:"View All Applications"}).click()
    await page.locator("lightning-spinner").waitFor({
    state: "hidden"
});
    await page.locator("//a[@data-label='Individuals']").click()
    await page.getByRole("link",{name:'p',exact:true}).click()
    await page.getByRole("button",{name:'Edit',exact:true}).click()
    await page.getByRole("combobox",{name:'Salutation'}).click()
    const dropdown = page.getByLabel("Salutation");
    await page.getByRole("combobox",{name:'Mr.'}).click()

    await page.getByRole("combobox",{name:'Mr.'}).click()
    await page.getByRole("textbox",{name:'First Name'}).fill("Rahul")
    await page.getByRole("button",{name:'Save',exact:true}).click()
    let Lead_name=page.getByText(("Mr. Rahul P"))
    await expect(Lead_name).toContainText("Rahul P")
    







})

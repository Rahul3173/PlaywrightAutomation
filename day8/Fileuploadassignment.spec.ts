import {test,expect} from "@playwright/test";

test.use({
    storageState:'Data/sflogin.json'
})

test("file upload",async ({page})=>{
    await page.goto("https://orgfarm-2d07b9bea0-dev-ed.develop.lightning.force.com/lightning/page/home")
    await page.getByRole("button",{name:"App Launcher"}).click()

    await page.getByRole("button",{name:"View All Applications"}).click()
        await page.locator('#spinner-container').waitFor({
    state: 'hidden',
    timeout: 30000
})

    await page.getByRole("combobox",{name:"Search apps or items..."}).fill("Accounts")

    await page.locator(".slds-rich-text-editor__output").click()
    await page.getByRole("button",{name:"New",exact:true}).click()
    await page.getByRole("textbox",{name:"Account Name"}).fill("testLeaf")
    await page.getByRole("combobox",{name:"Rating"}).click()

// Select Warm
    await page.getByRole("option", {name: "Warm"}).click()

    await page.getByRole("combobox",{name:"Type",exact:true}).click()
    await page.getByRole("option", {name: "Prospect"}).click()

    await page.getByRole("combobox",{name:"Industry"}).click()
    await page.getByRole("option", {name: "Banking"}).click()

    await page.getByRole("combobox",{name:"Ownership"}).click()
    await page.getByRole("option", {name: "Public"}).click()

    await page.getByRole("button",{name:"Save",exact:true}).click()

    //Assert 
    await expect(
    page.locator('lightning-formatted-text[slot="primaryField"]').filter({hasText: "testLeaf"})).toBeVisible();
    await page.getByRole("button",{name:"Upload Files Or drop files"}).setInputFiles('Data/TestFile.docx')//input[type='file] to find elements in DOM

    //Done 
    await page.getByRole("button",{name:"Done",exact:true}).click()
    await expect(page.locator("//span[@data-aura-class='uiOutputText']").filter({hasText:"TestFile.docx"})).toContainText("TestFile.docx")//filters locators with a text 














    
})
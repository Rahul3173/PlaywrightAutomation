import {expect, test} from "@playwright/test"

test("Learn locators- Edit Lead",async ({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/main')   
    test.setTimeout(60000)
 
    //Login
    await page.getByRole('textbox', { name: 'Username' }).fill('democsr2')
    await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa')
    await page.getByRole('button', { name: 'Login' }).click()
    await page.locator("//div[@id='label']").click()
    await page.locator("//a[text()='Create Lead']").click()
    await page.locator("#createLeadForm_companyName").fill("Meta")
    await page.locator("#createLeadForm_firstName").fill("Rahul")
    await page.locator("#createLeadForm_lastName").fill("Prakash")
    await page.locator(".smallSubmit").click()
    await page.getByRole("link",{name:'Edit'}).click()
    await page.locator("#updateLeadForm_companyName").fill("MetaAI")
    await page.locator("//input[@class='smallSubmit']").first().click()
    await expect(page.locator("#viewLead_companyName_sp")).toContainText("MetaAI")

    



})
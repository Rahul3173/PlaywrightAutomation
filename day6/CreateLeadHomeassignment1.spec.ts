import {test} from "@playwright/test"

test("Create Lead ",async ({page})=>{
    test.setTimeout(600000)
    page.goto("http://leaftaps.com/opentaps/control/main")
    //Enter username and password
    await page.getByRole('textbox', { name: 'Username' }).fill('democsr2')
    await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa')

    //Login
    await page.getByRole('button', { name: 'Login' }).click()

    //click CRM/SFA
    await page.locator("//div[@id='label']").click()
    //Click Leads
    await page.locator("//a[text()='Leads']").click()
    //Click Create Lead
    await page.locator("//a[text()='Create Lead']").click()
    //Fill Company name , first name , lastname , salutation,Title , Annual Revenue , Department , Mobile number
    await page.locator("#createLeadForm_companyName").fill("Meta")
    await page.locator("#createLeadForm_firstName").fill("Rahul")
    await page.locator("#createLeadForm_lastName").fill("Prakash")
    await page.locator("#createLeadForm_personalTitle").fill("Hi testLeaf")
    await page.locator("#createLeadForm_generalProfTitle").fill("QA tester")
    await page.locator("#createLeadForm_annualRevenue").fill("100000000")
    await page.locator("#createLeadForm_departmentName").fill("QA")
    await page.locator("#createLeadForm_primaryPhoneNumber").fill("95002844324")
    //create Lead
    await page.locator(".smallSubmit").click()


    
})
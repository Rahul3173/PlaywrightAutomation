import {test, expect} from "@playwright/test"
test ("Multiwindow Handling ", async({page,context}) => {

//Step 1: Lauch the Application URL    
await page.goto("https://leaftaps.com/opentaps/control/main")
await page.waitForLoadState('domcontentloaded')

//Step 2: Identify the locator & create reference
await page.getByRole('textbox', { name: 'Username' }).fill('demosalesmanager')
await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa')
await page.getByRole('button', { name: 'Login' }).click()
await page.getByRole('link', { name: 'CRM/SFA' }).click()
await page.getByRole('link', {name: 'Leads', exact:true}).click()
await page.getByRole('link', {name: 'Merge Leads'}).click()

//Creating reference

let FromLeadWidget = page.getByRole('link', {name: 'Lookup'}).nth(0)
let ToLeadWidget= page.getByRole('link', {name: 'Lookup'}).nth(1)

//Registering event lister with promise and assign to array -----CONCURRENT APPROACH

let [page1]=await Promise.all([context.waitForEvent('page'),FromLeadWidget.click()])
await page1.locator("(//div[@class='x-grid3-cell-inner x-grid3-col-partyId']//a)[1]").click()
let [page2]=await Promise.all([context.waitForEvent('page'),ToLeadWidget.click()])
await page2.locator("(//div[@class='x-grid3-cell-inner x-grid3-col-partyId']//a)[2]").click()

//Alert handling --Registering an alert

page.once('dialog',async (alert)=>{
    let alerttype=alert.type()
    console.log(alerttype)

    let alertMessage=alert.message()
    console.log(alertMessage)

    await alert.accept()

})
//Merge button 
await page.locator(".buttonDangerous").click()

//assertion 
await expect(page).toHaveTitle("View Lead | opentaps CRM")
})


















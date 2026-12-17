import {test} from "@playwright/test"

import dotenv from "dotenv"


test("Data Parameterization Assignment using Envfile",async ({page})=>{

            dotenv.config({path:'Data/QA.env'})
   
            await page.goto(<string> process.env.LF_URL) //Type assertion one way(<string>) --- Accepts it as a string but doesnt convert it 
            await page.waitForLoadState('domcontentloaded')
            let Username=process.env.LF_Username as string // Type assertion second way(as string) -- Accepts it as a string but doesnt convert it 
            let Password=process.env.LF_Password as string
            
            await page.getByRole('textbox', { name: 'Username' }).fill(Username)
            await page.getByRole('textbox', { name: 'Password' }).fill(Password)
            await page.getByRole('button', { name: 'Login' }).click()

    await page.getByRole('link', { name: 'CRM/SFA' }).click()
    await page.getByRole('link', {name: 'Leads', exact:true}).click()
    await page.getByRole('link', {name: 'Create Lead', exact:true}).click()
    await page.locator("#createLeadForm_companyName").fill("Meta")
    await page.locator("#createLeadForm_firstName").fill("Rahul")
    await page.locator("#createLeadForm_lastName").fill("Prakash")
    await page.locator("#createLeadForm_dataSourceId").selectOption({label:"Direct Mail"})
    
    await page.locator("#createLeadForm_marketingCampaignId").selectOption({label:"Demo Marketing Campaign"})
    //Print all values and count 
    let DDvalues=page.locator("//select[@id='createLeadForm_marketingCampaignId']//option")
    let DDcount= await DDvalues.count()
    console.log(DDcount)

    for (let i=0;i<DDcount;i++){
        console.log(await DDvalues.nth(i).innerText())   //Prints text inside a tag 
    }
    //Industry ,currency , marketing option , country , state
    await page.locator("#createLeadForm_industryEnumId").selectOption({index:6})
    await page.locator("#createLeadForm_currencyUomId").selectOption({value:"INR"})
    await page.locator("#createLeadForm_generalCountryGeoId").selectOption({value:"IND"})
    await page.locator("#createLeadForm_generalStateProvinceGeoId").selectOption({label:"Indiana"})

    let DDvalues2=page.locator("//select[@id='createLeadForm_generalStateProvinceGeoId']//option")
    let DDcount2=await DDvalues2.count()
    console.log(DDcount2)

    for(let i=0;i<DDcount2;i++){
        console.log(await DDvalues2.nth(i).innerText())
    }

    //Click Lead
    await page.locator("//input[@class='smallSubmit']").click()










})
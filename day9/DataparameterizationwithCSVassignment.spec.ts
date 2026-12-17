
import {test} from "@playwright/test"
import {parse} from "csv-parse/sync"
import fs from 'fs'
import path from "path"

// Read CSV file
let csv_data:any[] = parse(
    fs.readFileSync('Data/Testtaps.csv','utf-8'),//parse - Converts file into objects , fs - reads file , columns - considers first row as column name 
    {columns:true, skip_empty_lines:true}
)

// Create separate test for each CSV record
 test("CSV assignment", async ({page})=>{
    for(let credentials of csv_data){

   

        await page.goto("https://leaftaps.com/opentaps/control/main")

        await page.getByRole('textbox', {name:'Username'}).fill(credentials.username)

        await page.getByRole('textbox', {name:'Password'}).fill(credentials.password)

        await page.getByRole('button', {name:'Login'}).click()
    }

        // Navigate to Create Lead
        await page.getByRole('link', {name:'CRM/SFA'}).click()
        await page.getByRole('link', {name:'Leads', exact:true}).click()
        await page.getByRole('link', {name:'Create Lead', exact:true}).click()

        // Fill Lead details
        await page.locator("#createLeadForm_companyName").fill("Meta")
        await page.locator("#createLeadForm_firstName").fill("Rahul")
        await page.locator("#createLeadForm_lastName").fill("Prakash")

        await page.locator("#createLeadForm_dataSourceId").selectOption({label:"Direct Mail"})
        await page.locator("#createLeadForm_marketingCampaignId").selectOption({label:"Demo Marketing Campaign"})

        await page.locator("#createLeadForm_industryEnumId").selectOption({index:6})
        await page.locator("#createLeadForm_currencyUomId").selectOption({value:"INR"})
        await page.locator("#createLeadForm_generalCountryGeoId").selectOption({value:"IND"})
        await page.locator("#createLeadForm_generalStateProvinceGeoId").selectOption({value:"IN"})

        // Create Lead
        await page.locator("//input[@class='smallSubmit']").click()

    
})


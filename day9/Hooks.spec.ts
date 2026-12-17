//hooks

import {test} from "@playwright/test"


import {parse} from "csv-parse/sync"

import fs from 'fs'

//value is declared globally
let value:any[]

//execute in serial mode
//test.describe.serial('executes in serial mode',async () => {
    

//data setup
test.beforeAll('data connectivity',async () => {
console.log("Runs before all the test")
value=parse(fs.readFileSync('Data/sflogin.csv','utf-8'),{columns:true,skip_empty_lines:true})
   
})


//login functionlity
test.beforeEach('login',async ({page}) => {
console.log('Runs before each and every test')
await page.goto('https://leaftaps.com/opentaps/control/main')
await page.locator('#username').fill(value[0].username)
await page.locator('#password').fill(value[0].password)
await page.locator('.decorativeSubmit').click()
await page.locator('text=CRM/SFA').click()

})


//create lead
test('create lead module',async ({page}) => {
console.log(" Runs for lead creation")
await page.locator('//a[text()="Leads"]').click()
await page.waitForTimeout(2000)   
})


//create account
test('create account module',async ({page}) => {
console.log("Runs for account creation")
await page.locator('//a[text()="Accounts"]').click()
await page.waitForTimeout(2000)
    
})


//test result
test.afterEach('print the test result',async ({},testinfo) => {
console.log("result for each and every test")
console.log(testinfo.status)//
console.log(testinfo.title)
   
})


//close the browser and data connections
test.afterAll('close the data connections',async ()=>{
console.log("Runs after all the test");

    
})


//})
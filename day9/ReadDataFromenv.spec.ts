//Env file code base

import {test} from "@playwright/test"

import dotenv from "dotenv"


let filename=process.env.envfile || "uat" || "prod" || "qa" 

dotenv.config({path:`Data/${filename}.env`})

//reading data single environment ex: prod.env
// dotenv.config({path:'Data/prod.env'})

//console.log(process.env.username)//admin

//it will read system environment variables
//console.log(process.env)

// console.log(process.env.LF_Url) //https://leaftaps.com/opentaps/control/main
// console.log(process.env.LF_Username)//democsr2
// console.log(process.env.LF_Password)//crmsfa

let url=process.env.LF_Url as string
let username=process.env.LF_Username as string
let password=process.env.LF_Password as string

//type assertion <string>, as string

test('reading the data from env file',async ({page}) => {

//await page.goto(<string>process.env.LF_Url)
await page.goto(url)

//await page.locator('#username').fill(process.env.LF_Username as string)
await page.locator('#username').fill(username)

//await page.locator('#password').fill(process.env.LF_Password as string)
await page.locator('#password').fill(password)

await page.locator('.decorativeSubmit').click()
    
})
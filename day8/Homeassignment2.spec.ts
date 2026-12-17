import test from "@playwright/test";

import {parse} from "csv-parse/sync"
import fs from "fs"
import path from 'path'



test("Reading data from CSV file",async ({page})=>{

    let value =parse(fs.readFileSync('D:/TestLeaf/Utils/Testdata.csv','utf-8'),{columns:true,skip_empty_lines:true})
    console.log(value)

    //await page.goto("https://login.salesforce.com/")



})
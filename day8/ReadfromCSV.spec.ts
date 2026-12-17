import {test,expect} from "@playwright/test"

import {parse} from "csv-parse/sync"

import fs from 'fs'
import path from 'path'


// let value=fs.readFileSync('Data/sflogin.csv')
// console.log(value)

//without utf-8
/* <Buffer 74 63 69 64 2c 75 73 65 72 6e 61 6d 65 2c 70 61 73 73 77 6f 72 64 0d 0a 74 63 30 30 31 2c 67 61 75 74 68 61 6d 69 2e 76 6e 40 74 65 73 74 6c 65 61 66 ... 71 more bytes> */

//with utf-8
// let value=fs.readFileSync('Data/sflogin.csv','utf-8')
// console.log(value)

/* tcid,username,password
tc001,gauthami.vn@testleaf.com,Welcome@123
tc002,dilipkumar.rajendran@testleaf.com,TestLeaf@2025 */


//relative path

//let value:any[]=parse(fs.readFileSync('Data/sflogin.csv','utf-8'),{columns:true,skip_empty_lines:true})

//absolute path
//let value:any[]=parse(fs.readFileSync(path.join(__dirname,'../../../Data/sflogin.csv'),'utf-8'),{columns:true,skip_empty_lines:true})
//console.log(value)

/* [
  {
    tcid: 'tc001',
    username: 'gauthami.vn@testleaf.com',
    password: 'Welcome@123'
  },
  {
    tcid: 'tc002',
    username: 'dilipkumar.rajendran@testleaf.com',
    password: 'TestLeaf@2025'
  }
] */

//   console.log(value[0].username);
//   console.log(value[0].password);


// for(let details of value){

// test(`reading data from csv file ${details.tcid}`, async ({page}) => {

// await page.goto('https://leaftaps.com/opentaps/control/main')

// await page.locator('#username').fill(details.username)

// await page.locator('#password').fill(details.password)

// await page.locator('.decorativeSubmit').click()
    
// })
    

// }
//Classroom Activity 2 : Playwright Window Handling

import


Application: https://www.leafground.com/window.xhtml

Objective: Handle a single child window and interact with elements in the child page.
Steps

1. Launch the URL:
   https://www.leafground.com/window.xhtml
2. Handle the single window scenario.
   - Click Open.
   - Capture the newly opened child page.
   - Print the title of the main page.
   - Print the title of the child page.
3. Switch to the child page.
4. Inspect the Email field and enter your email address.
5. Inspect the Message field and enter:
   "Playwright window handling"
ST
Sai - Testleaf
testleaf.com
12:08 PM
import {test} from "@playwright/test"

test('sequential way of handling windows',async ({page,context}) => {

await page.goto('https://www.amazon.in/')

//locator ref for search box
let searchBox=page.locator('[id="twotabsearchtextbox"]')

await searchBox.fill('iphone 18 pro')

await searchBox.press('Enter')

//register the event listener and create promise

let parentWin=context.waitForEvent('page')

//click action to trigger the new page

await page.locator('(//span[text()="iPhone 18 Pro Max (512 GB) - Glacier"])[1]').click()

//resolve the Event listener promise and capture the new page refernce

let childWin=await parentWin

await childWin.waitForLoadState('domcontentloaded')

let childPageTitle=await childWin.title()
console.log(childPageTitle);

// let price=await page.locator('//span[text()="1,98,900"]').nth(4).innerText()
// console.log(price);

let pageTitle=await page.title()
console.log(pageTitle)


//bringToFront()

await page.bringToFront()
await page.locator('//a[text()=" Electronics "]').click()

  
})

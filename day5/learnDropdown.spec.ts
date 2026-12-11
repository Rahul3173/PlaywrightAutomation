import {test} from "@playwright/test" 

test("Handle dropdowns",async ({page})=>{

await page.goto('https://leafground.com/select.xhtml;jsessionid=node01dx5zmort0obnlsd975uqp6197997803.node0')
await page.locator("//select[@class='ui-selectonemenu']").selectOption({label:'Playwright'})
await page.waitForTimeout(3000)
await page.locator("//select[@class='ui-selectonemenu']").selectOption({index:4})

}
)
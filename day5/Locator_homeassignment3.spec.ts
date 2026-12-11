import {test} from "@playwright/test"

test.use({
    storageState:'Data/sflogin.json'
})

test("Learn Locators-Create Individuals",async ({page})=>{
    await page.goto("https://orgfarm-2d07b9bea0-dev-ed.develop.lightning.force.com/lightning/page/home")
    await page.getByRole("button",{name:"App Launcher"}).click()
    await page.getByRole("button",{name:"View All Applications"}).click()


    await page.getByRole("link",{name:"Individuals"}).waitFor()
    await page.getByRole("link",{name:"Individuals"}).click()

    await page.getByRole("button",{name:"Individuals List"}).click()
    await page.getByRole("menuitem",{name:"New Individual"}).click()
    await page.getByRole("textbox",{name:"Last Name"}).fill("P")
    await page.getByRole("button",{name:"Save",exact:true}).click()
    let Verify_text=page.getByTitle("P",{exact:true})
    await test.expect(Verify_text).toHaveText("P")



    
})
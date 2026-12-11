import test from "@playwright/test";

test("Storage state",async ({page})=>{
    test.setTimeout(150000);
    await page.goto("https://login.salesforce.com")
    await page.getByPlaceholder("Enter your email address...").fill("rahul.developer777@gmail.com")
    await page.getByRole("button",{name:"Continue"}).click()
    await page.getByRole("textbox",{name:"password for rahul.developer777@gmail.com"}).fill("Rahul@TestLeaf7")
    await page.getByRole("button",{name:"Log In"}).click()
    //Wait for URL
    await page.waitForURL("https://orgfarm-2d07b9bea0-dev-ed.develop.lightning.force.com/lightning/page/home")
    await page.context().storageState({path:'Data/sflogin.json'})


})
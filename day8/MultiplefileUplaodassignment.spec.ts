import {test, expect } from "@playwright/test";
import path from "path"


test("multi file upload",async ({page})=>{
    await page.goto("https://www.leafground.com/file.xhtml")
    const path1=path.join(process.cwd(),"Data","Screenshot (1).png") // Used to combine multiple paths into one complete path 
    const path2=path.join(process.cwd(),"Data","Screenshot (2).png")
    await page.locator("//input[@type='file']").nth(1).setInputFiles([path1,path2])

    //Validation 
    await expect(page.locator(".ui-messages-error-detail").nth(0)).toContainText("Screenshot (1).png")
    await expect(page.locator(".ui-messages-error-detail").nth(1)).toContainText("Screenshot (2).png")

})
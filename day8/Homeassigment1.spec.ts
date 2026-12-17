import test from "@playwright/test";

test("Naukri File upload",async ({page})=>{

    await page.goto("https://www.naukri.com/registration/createAccount")
    await page.getByRole('radio',{name:"I'm experienced.   I have work experience (excluding internships)"}).click()
    await page.setInputFiles('.uploadResume resman-btn-primary resman-btn-small',"Data_test/Courses .pdf")



})
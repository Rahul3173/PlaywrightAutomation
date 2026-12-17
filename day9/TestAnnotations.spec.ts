import {test} from "@playwright/test"

test.describe('Lead Management',{
    tag:'@crmlead' //grep(global representation)
},async() => {

    test.describe.configure({mode:"parallel",retries:1})

    test('create lead',async ({page}) => {
    await page.goto('https://leaftaps.com/opentaps/control/login')
    console.log('lead is created successfully');
      
    })
    
    test('edit lead',{annotation:{
    type:'requirement',
    description:'user story id:2360'
   }
   },async ({page}) => {
    await page.goto('https://leaftaps.com/opentaps/control/login')
    console.log('lead is edited');
        
    })
    

    test('duplicate lead',async ({page}) => {
      await page.goto('https://leaftaps.com/opentaps/control/login')
    console.log('lead is duplicated successfully');  
    })
    
    test.fail('delete lead',async ({page}) => {
          await page.goto('https://leaftaps.com/opentaps/control/login')
    console.log('lead is deleted successfully');
    //throw new Error('failed due to assertion')
        
    })

    test('sample test',{
        tag: '@smoke'
    },async () => {
    //increase the timeout thrice =3*30=90000ms or 90s
        test.slow()
        console.log('sample test execution timeout:',test.info().timeout);
        
        
    })
    
})


 //command to execute with grep:

// npx playwright test --grep "@tagname"
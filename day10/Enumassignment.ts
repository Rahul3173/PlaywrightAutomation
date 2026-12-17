import {test} from "@playwright/test"

enum Environment{ //Creating a String Enum 
    LOCAL="LOCAL",
    DEVELOPMENT="DEVELOPMENT",
    STAGING="STAGING",
    PRODUCTION="PRODUCTION"
}

function runTests(Env:Environment):void{ //Creating a Function that accepts enum as parameter type and Void return
    console.log(`Running tests in  ${Env} environment`)
}

runTests(Environment.LOCAL)
runTests(Environment.PRODUCTION)
runTests(Environment.STAGING)
runTests(Environment.DEVELOPMENT)

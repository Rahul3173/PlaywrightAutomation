//type Alias-> custom type
// 1. type union(|)
// 2. type intersection(&)


//union with let keyword

let loginDetails:string | number 
loginDetails="gauthami@gmail.com"
loginDetails=789367892
//loginDetails=true  (restricting the choice to number or string but boolean is not accepted)
console.log(loginDetails)//789367892


//type union with custom datatype "supportedBrowser"(user defined)

type supportedBrowsers= "chrome"|"edge"|"webkit"|"firefox"

function invokeBrowser(browserName:supportedBrowsers){

if(browserName==="chrome"){
    console.log("client specific browser", browserName);
    
}else if(browserName==="edge"){
    console.log("client specific browser", browserName);
    
}else if(browserName==="webkit"){
    console.log("client specific browser", browserName);
    
}else if(browserName==="firefox"){
    console.log("client specific browser", browserName);
    
}else{
    console.log("invalid browser",browserName);
    
}

}

invokeBrowser('chrome')
//invokeBrowser('opera')
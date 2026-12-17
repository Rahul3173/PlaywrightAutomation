//type Alias-> custom type
// 1. type union(|)
// 2. type intersection(&)


//type union with custom datatype "PaymentMethods"(user defined)

type PaymentMethods= "UPI"|"CreditCard"|"Paypal"|"Cash"

function invokePayment(PayemntType:PaymentMethods){

if(PayemntType==="UPI"){
    console.log("client specific PaymentMethod", PayemntType);
    
}else if(PayemntType==="Paypal"){
    console.log("client specific PaymentMethod", PayemntType);
    
}else if(PayemntType==="CreditCard"){
    console.log("client specific PaymentMethod", PayemntType);
    
}else if(PayemntType==="Cash"){
    console.log("client specific PaymentMethod", PayemntType);
    
}else{
    console.log("invalid browser",PayemntType);
    
}

}

invokePayment('Cash')
//invokeBrowser('opera')
let apiResponse:any="OK"
apiResponse=200

//type assertion: tell the compiler to treat a value as a specific data type without changing the actual value at runtime.

//1.using <string> for type assertion

let response=<string>apiResponse
console.log(typeof response)//number (no type coversion, just treating as string)

//2. using as string
let response1=apiResponse as string
console.log(typeof response1)//number

//print string in type Script
console.log("TypeScript Basics")


//implicit inference :TypeScript automatically infers the data type without explicitly declaring it

let eName="gauthami"
//eName=123 //can be assigned to string ,as eName variable is restricted to string type
eName="456" 
console.log(eName);


//explicit interference: Explicit typing is manually declaring the data type of a variable using a type annotation
let phNumber:number=679036552
phNumber=123
console.log(phNumber)//123
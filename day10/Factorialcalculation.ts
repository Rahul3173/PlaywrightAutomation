function Factorial(n:number):number{
    let result:number=1
    if(n<0){
        throw new Error("Factorial not applicable for negative numbers")
    }
    else{
        
    for(let i=n;i>=1;i--){
        result=result*i
    }
    }
    return result
}
console.log(Factorial(5))

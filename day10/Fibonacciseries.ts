function fibonacci(n:number){ //assigning  first two values 
    let first:number=0
    let second:number=1

    for(let i=1;i<=n;i++){ //Looping to find sequence of numbers
        console.log(first)
        let next:number=first+second

        first=second //Swapping values 
        second=next
    }

}

fibonacci(5)//Print the fibonacci series    
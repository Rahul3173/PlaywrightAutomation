//object -> collection of related data stored as a key and value pair

//conventional way to declare multiple varaible to hold different data
/* let userName=""
let userAge=""
let userContact="" */

//object literal -> i varaible stores all the related data(properties) in the form of key-values pairs.

//implict way of creating an object
//ex: let userDeatils="usha"

// let userDetails={
// userName:"usha",
// userAge:35,
// userContact:987643678

// }

// console.log(userDetails) //{ userName: 'usha', userAge: 35, userContact: 987643678 }
// console.log(userDetails.userContact)//dot notation to access specific property-987643678


//explicit way writing object literal

//ex: let userDetails:string="usha"

let userDetails:{
"@userName":string,
userAge?:number,  //userAge is optional member
userContact:number

}={
"@userName":"ramya",
userAge:25,
userContact:987653423
}

//userDetails.userAge=30  //reassign the value

//console.log(userDetails)//{ userName: 'ramya', userAge: 25, userContact: 987653423 }
//console.log(userDetails.userName)//ramya
console.log(userDetails["@userName"])  //special cha's in key is represent as string and accessed using bracket notation[]


/*----------------------------------------- Lacture-23 ---------------------------------------*/


const user = {

    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username}, welcome to website`);/* "this" is refer corrent contact's */
        console.log(this);/* all content are print */
        
    }

}

// user.welcomeMessage()
// user.username = "sam"
// user.price = 199
// user.welcomeMessage()

// console.log(this);/* {}"empty", becous is dosen't have any contant */

// function chai(){
//     console.log(this);/* many value are print, becous it is in funtion */
    
// }
// chai()

// function chai(){
//     let username = "hitesh"
//     console.log(this.username);/* undefined, becous our contact is use only in object */
    
// }



// const chai = function() {
//     let username = "hitesh"
//     console.log(this.username);/* same result */
// }

// chai()


// const chai = () => {
//     let username = "hitesh"
//     console.log(this.username);/* same result */
// }
/* it's a arrow function */


// const chai = () => {
//     console.log(this);/* {}"empty" */
// }

// chai()


// const addTwo = (num1, num2) => {
//     return num1 + num2
// }


// const addTwo = (num1, num2) =>  num1 + num2 /* it is a "impilesite" funtion, work is same */

// const addTwo = (num1, num2) =>  ( num1 + num2 ) /* this method use in meanly "react" */

const addTwo = (num1, num2) => ({ username: "hitesh" })/* you want print object, then you use carly brases */


console.log(addTwo(3, 4));

// const myArray = [1, 2, 3, 4]
// myArray.forEach()/* "()" in this we enter "classic function's","arrow function's" */
/* This time we not discous it , we study this in loop */



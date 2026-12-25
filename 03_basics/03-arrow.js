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


const addTwo = (num1, num2) => {
    return num1 + num2
}

console.log(addTwo(3, 4));


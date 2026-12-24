
/*----------------------------------------- Lacture-19 ---------------------------------------*/


function sayMyName() {
    console.log("H");
    console.log("I");
    console.log("T");
    console.log("E");
    console.log("S");
    console.log("H");
    
}

// sayMyName()



// function addTwoNumbers(number1, number2){
//     console.log(number1 + number2);
// }
/* "(number1, number2)" present in brakit, we call as parameters */

// addTwoNumbers(3, 4)/* out-put: 7 */
// addTwoNumbers(3, "4")/* out-put: 34 (tret as a strings) */
// addTwoNumbers(3, "a")/* out-put: 3a (tret as a strings) */
// addTwoNumbers(3, null)/* out-put: 3 */
/* "(3, 4)" present in brakit, we call as arguments */

function addTwoNumbers(number1, number2){
    let result = number1 + number2
    return result
}

const result = addTwoNumbers(3, 5)/* we store in a variable */
// console.log("Return", result);

// function loginUserMessage(username) {
//     if(username === undefined){
//         console.log("Please enter a username");
//     }
//     return `${username} just logged in`
// }

// function loginUserMessage(username) {
//     if(!username){ /* "(!username)" it's work is same, it is use mainly in "react" */
//         console.log("Please enter a username");
//         return/* code is not exicute, who's present after a return */
//     }
//     return `${username} just logged in`
// }


function loginUserMessage(username = "sam") {
    if(!username){ /* we naver go in "if" becous we consider default value is "sam" */
        console.log("Please enter a username");
        return/* code is not exicute, who's present after a return */
    }
    return `${username} just logged in`
}

/* username is not enter, then print: Please enter a username; */
// console.log(loginUserMessage("hitesh"))/* out-put: hitesh just logged in */
// console.log(loginUserMessage(""))/* out-put: just logged in */
// console.log(loginUserMessage())/* out-put: Please enter a username, undefined just logged in */


/*----------------------------------------- Lacture-20 ---------------------------------------*/


// function calculateCartPrice(...num1){ /* (...) it is a rest opretur, it is a (rest/sprite) opretur, where are is rest or sprite  opretur, is depend on it's use    */
//     return num1
// }
// console.log(calculateCartPrice(200, 400, 500, 2000, 4000, 5000));


function calculateCartPrice(val1, val2, ...num1){ 
    return num1
}
// console.log(calculateCartPrice(200, 400, 500, 2000, 4000, 5000));/* out-put: [ 500, 2000, 4000, 5000 ]; "(200, 400) this value are goan in (val1, val2)" */




const user = {
    username: "hitesh",
    price: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`)
}
// handleObject(user)
handleObject({
    username: "sam",
    price: 399
})

const myNewArray = [200, 400, 100, 600]

function returnSEcondValue(getArray){
    return getArray[1]
}

// console.log(returnSEcondValue(myNewArray));
console.log(returnSEcondValue([200, 400, 100, 600]));








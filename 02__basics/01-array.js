
/*----------------------------------------- Lacture-14 ---------------------------------------*/


//*** Array */

const myArr = [0, 1, 2, 3, 4, 5]
const myHeors = ["shaltiman", "naagraj"]

const myArr2 = new Array(1, 2, 3, 4)
// console.log(myArr[5]);/* (5) this shown place no. */


//** Array methods */

// myArr.push(6)/* push(6) ==> 0 - 6 */
// myArr.push(7)
// myArr.pop()/* remove last digit "push(7) ==> 0-6" */

// myArr.unshift(9)/* it add digit in start */
// myArr.shift()/* it remove first digit */

// console.log(myArr.includes(9));/* by this we check the value is exist or not */
// console.log(myArr.indexOf(9));/* in index value is not exist (-1) */
// console.log(myArr.indexOf(5));/* or exist (it show you) */

// const newArr = myArr.join()/* It conver "Array" tyoe to "String" type */ 

// console.log(myArr);
// console.log(typeof newArr);



//** slice, splice */

console.log("A", myArr);

const myn1 = myArr.slice(1, 3)/* last digit is not print */
console.log(myn1);
console.log("B", myArr);


const myn2 = myArr.splice(1, 3)/* 1-3 all are print, but it do change to orignal Array "Ex:[ 1, 2, 3 ], c [ 0, 4, 5 ]; " */
console.log(myn2);
console.log("c", myArr);







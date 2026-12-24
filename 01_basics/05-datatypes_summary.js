
/*---------------------------------------- Lacture-9 --------------------------------------*/


/* JS have types of data (data-types) "Primitive" and (Non Primitive) */

/* Primitive
        7 Types: String, Number, Boolearn, Null, Undefined, Symbol, BigTnt; */


/* Reference (Non Primitive)
        3 types: Arry, Object, Function; */
/* all's data types is "function" expect Function => ObjectFunction */


const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTem = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

// console.log(id === anotherId);

const bigNumber = 1234567891472583691593576n

// console.log(typeof outsideTem);


const hero = ["Nasir Khan", "Ayyub Khan", "Mannan Khan", "Ajju Khan", "Saleem Khan", "Jameel Khan"];
let myObj = {
        name: "hitesh",
        age: 22,
}
const myFunction = function() {
        // console.log("Hello World");
}
 
// console.log(typeof myFunction);

// ************************************************************************************************

/*----------------------------------------------- lacture-10 ------------------------------------*/

/* Stack (Primitive), Heap (Non Primitive) */
/* IN a stack have a copy value & In a Heap have orignal  */

let myYoutubename = "hiteshchoudhrydotcom"

let anothername = myYoutubename
anothername = "chaiurcode"

console.log(myYoutubename);
console.log(anothername);

let userOne = {
        email: "user@gmail.com",
        upi: "user@ybl"      
}

let userTwo = userOne
userTwo.email = "hitesh@gmail.com"

console.log(userOne);
console.log(userTwo);





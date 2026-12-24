
/*----------------------------------------- Lacture-16 ---------------------------------------*/


//***** Singleton */
/* you make any thigs by a constracter is called "Singleton" */
//Object.create/* it is a constracter method */

//***** Object Literals */

const mySym = Symbol("key1")

const JsUser = {

    name: "Hitesh",
    "fullname": "Hitesh Choudary",/* it is not print by previous method */
    [mySym]: "mykey1",/* "[]" without using brakite, is not define as a symbol, using brakite is define as a symbol */
    age: 18,
    location: "jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["monday", "saturday"]

}


// console.log(JsUser.email);
// console.log(JsUser["email"]);/* In some special case, prefer this method */
// console.log(JsUser["fullname"]);
// console.log(JsUser[mySym]);


JsUser.email = "hitesh@chatgpt.com"
// Object.freeze(JsUser)/* by this email is lock, any bady is not change email */
JsUser.email = "hitesh@microsoft.com"
// console.log(JsUser);

/* Out-Put 

 name: 'Hitesh',
  fullname: 'Hitesh Choudary',
  age: 18,
  location: 'jaipur',
  email: 'hitesh@chatgpt.com',
  isLoggedIn: false,
  lastLoginDays: [ 'monday', 'saturday' ],
  Symbol(key1): 'mykey1'
 */

/* befor use this, do comment "freeze"  */
JsUser.greeting = function() {
    console.log("Hellow JS User");
}
JsUser.greetingTwo = function(){
    console.log(`Hellow JS User, ${this.name}`);/* By "this" it konw, what is presnt in "JsUser" */
    
}
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());







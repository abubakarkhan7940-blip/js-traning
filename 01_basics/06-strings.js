
/*----------------------------------------- Lacture-11 ----------------------------------------*/


const name = "hitesh"

const repoCount = 50

// console.log(name + repoCount + "value"); /* it is not readable  */


console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('hitesh-hc-com')

console.log(gameName[0]);
console.log(gameName.__proto__);
/* ".__proto => {}" [more codes are avalable but it is easy] */

console.log(gameName.length);
console.log(gameName.toUpperCase());


console.log(gameName.charAt(2));
console.log(gameName.indexOf('t'));


const newString = gameName.substring(0, 4)  /* it is not print last word */
console.log(newString); 
const anotherString = gameName.slice(-8, 4) /* -ve are not print it start print 0 */
console.log(anotherString);

const newStringOne = "    hitesh   "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://hitesh.com/hitesh%20choudry" 


console.log(url.replace('%20', '-'));
console.log(url.includes('hitesh'));

console.log(gameName.split('-'));









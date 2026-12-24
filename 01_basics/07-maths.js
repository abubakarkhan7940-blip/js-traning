
/*----------------------------------------- Lacture-12 ----------------------------------------*/


const score = 400
// console.log(score);

const balance = new Number(100.2524)
// console.log(balance);

// console.log(balance.toString().length); /* length show how many digits(number) including decimal are presint in this(balance)  */
// console.log(balance.toFixed(2)); /* (2) is shown as how many number's are show after decimal "(Ex: 100.2524 ==> 100.25, 100.2584 ==> 100.26;)" like that */

const otherNumber = 1123.225
// console.log(otherNumber.toPrecision(3));/* (3) this mean how many number's are shown in total , it start to first "(Ex: 23.895 ==> 23.9, 23.225 ==> 23.2, 123.295 ==> 123, 1123 ==> 1.12e+3('+3' is a power))" */


const hundreds = 1000000
// console.log(hundreds.toLocaleString('en-IN')); /* 'toLocaleString' it convert */
/* "1000000  ==> 10,00,000" easy for read [('en-IN) 'IN" mean it convert Indian type,  "AM" mean Amrican type], etc (check MDN note's)*/

/******************************************** Maths ********************************************/


// console.log(Math);
// console.log(Math.abs(-4));/* It change only -ve to +ve */
// console.log(Math.round(4.3));/* round of do "Ex: '(4.3 ==> 4)' & '(4.6 ==> 5)';" */
// console.log(Math.ceil(4.2));/* It do max value "Ex: '(4.2 ==> 5)' & '(4.7 ==> 5)';" */
// console.log(Math.floor(4.1));/* It do min value "Ex: '(4.1 ==> 4)' & '(4.8 ==> 4)';" */
/* "ceil" & "floor" are use very some time  */
// console.log(Math.min(4, 3, 2, 1));
// console.log(Math.max(4, 3, 2, 1));

console.log(Math.random());/* It give value 0-1 always */
console.log(Math.random()*10);/* After multiplay by 10 desimal shift 1 digit in right */
console.log((Math.random()*10) + 1 );/* Add 1 becous, random value's are between 0-10 some posibelity it give answer is 0. becous of this we add 1  */
console.log(Math.floor(Math.random()*10) + 1 );/* floor basicaly round of lowest value */

const min = 10
const max = 20
console.log(Math.floor(Math.random() * (max - min + 1)) + 10);







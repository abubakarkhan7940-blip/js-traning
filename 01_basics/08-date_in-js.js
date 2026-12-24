
/*----------------------------------------- Lacture-12 ----------------------------------------*/


let myDate = new Date()
// console.log(myDate);/* It's out put is not readable (out-put:2026-12-19T06:08:51.062Z;) */
// console.log(myDate.toString());/* Out-put:Sat Dec 19 2026 11:38:51 GMT+0530 (India Standard Time) */
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString());
/* MOore mathard are avalable */
// console.log(typeof myDate);/* object */

const myCreatedDate = new Date(2023, 0, 23)
// console.log(myCreatedDate.toDateString());

const mayCreatedDate = new Date(2023, 0, 23, 5, 3)
// console.log(mayCreatedDate.toLocaleString());

const meCreatedDate = new Date("01-14-2023")/* "2023-01-12" this patern callsd as "mmddyy" */
// console.log(meCreatedDate.toLocaleString());

let myTimeStamp = Date.now()
// console.log(myTimeStamp);
// console.log(meCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));/* "Math.floor" is use for remove decimal"/

let newDate = new Date()
console.log(newDate.getDate());
console.log(newDate.getDay());

newDate.toLocaleString(`default`, {
weekday: "long"
    })  









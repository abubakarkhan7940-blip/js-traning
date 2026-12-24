
/*----------------------------------------- Lacture-15 ---------------------------------------*/


const marvel_heros = ["thor", "ironman", "spaiderman"]
const dc_heros = ["superman", "flash", "batman"]

// marvel_heros.push(dc_heros)/* it use to combaine they */
// console.log(marvel_heros);/* Out-put: [ 'thor', 'ironman', 'spaiderman', [ 'superman', 'flash', 'batman' ] ] not perfactly combined */

// console.log(marvel_heros[3][1]);/* it find digit, which present in 3, 1 */
/* This is not right way to write */

// marvel_heros.concat(dc_heros)/* it's and push are give same out-put */
// const allHeros = marvel_heros.concat(dc_heros)/* concat is a return new array */

// console.log(allHeros);/* Out-put: [ 'thor', 'ironman', 'spaiderman', 'superman', 'flash', 'batman' ]; */ /* they are marge properly */

const all_new_heros = [...marvel_heros, ...dc_heros]/* it split arrays *//* most people prefer this method. We combine two or more arrays */
// console.log(all_new_heros);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]
const real_another_array = another_array.flat(Infinity) /* In one array have more arrays, and we want only one array, then we use "flat" "()" it reprisent how mach arrays in first array */
/* "(Infinity)" by this we don't want count */
console.log(real_another_array);



console.log(Array.isArray("Hitesh"));/* we are asking is array or not */
console.log(Array.from("Hitesh"));/* we convert it in array */
console.log(Array.from({name: "Hitesh"}));/* "Out-put [](empty)" it is not convert direct in array */

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1, score2, score3));/* convert Array by of/from */




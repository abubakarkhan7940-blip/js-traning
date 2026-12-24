/*---------------------------------- Lacture-1 (introduction) --------------------------------*/
/*------------------------------------- Lacture-2(startup) -----------------------------------*/
/*-------------------------------------- Lacture-3(Github) -----------------------------------*/


/*----------------------------------------- Lacture-4 ----------------------------------------*/


const accountId = 551500
let accountEmail = "abubakar@gmail.com"
var accountPassword = "443355"
accountCity = "Kamptee"
let accountState; /* without any value is un difine */

//accountId = 2 /* not allowed */
accountEmail = "siddique@gmail.com"
accountPassword = "12345"
accountCity = "Pune"

console.log(accountId);

/*
Prefer not to use "var"
becous of issue in block scope and functional scope
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])


/* every time write a code use (const, let, etc.) note write code direct (accountXyz) */
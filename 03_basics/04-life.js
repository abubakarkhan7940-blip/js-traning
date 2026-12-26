
/*----------------------------------------- Lacture-24 ---------------------------------------*/


/***** Immediately Invoked Function Expressions (IIFE) */

(function chai() {
    /* is a named IIFE */
    console.log(`DB CONNECTED`);
    
}) (); /* immediately work and remove global scope palution is called "IIFE" */
/* for ending code ";" is importend */

( (name) => {
    /* is a simple IIFE */
    console.log(`DB CONNECTED TWO ${name}`);
    
}) ("hitesh"); /* same work in arrow function */





/*------------------------------- Lacture-25(theory & use browser) ----------------------------*/




/*----------------------------------------- Lacture-21 ---------------------------------------*/


// var c = 300
/* it is a global scope, every global value is present in block scope */
let a = 300

if (true) {
    let a = 10
    const b = 20
    // console.log("INNER: ", a);
    
}
/* any thigs present in "{}" is called block scope, block scope value can not be goan out side to "carly breses({})"" */

// console.log(a);
// console.log(b);
// console.log(c);





/*----------------------------------------- Lacture-22 ---------------------------------------*/


function one() {

    const username = "hitesh"
    function two() {
        const website = "youtub"
        console.log(username);
    }
    // console.log(website);/* error */
    two()
    
}

// one()

if (true) {

    const username = "hitesh"
    if(username === "hitesh"){
        const website = " youtub"
        // console.log(username + website);    
    }
    // console.log(website);/* error scope is not here */
    
}

// console.log(username);/* error scope is not here */




//*******************************************insteresting ********************************/



console.log(addone(5))


function addone(num){
    return num + 1
}



addTwo(5)/* error becous it hold in variable */
const addTwo = function(num) {
    return num + 2
}






/*----------------------------------------- Lacture-17 ---------------------------------------*/


//**** Objects Singleton */

// const tinderUser = new Object()/* singleton object */
const tinderUser = {}/* non-songleton Object */
/* Out-Put are same */

tinderUser.id = "123abc"
tinderUser.name = "summy"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const ragularUser = {

    eamil: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "hitesh",
            lastname: "choudhary"
        }
    }

}

// console.log(ragularUser.fullname.userfullname.firstname);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "c", 4: "d"}
// const obj3 = { obj1, obj2 }/* Out-Put: { obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'c', '4': 'd' } }; */
// const obj3 = Object.assign({}, obj1, obj2)/* Out-Put: { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }; */__/* "{}" it is a optional peramit, but "{}" it is good for attach */
const obj3 = {...obj1, ...obj2}/* maxmam times we use this method */
// console.log(obj3);


const user = [
    {
        id: "1",
        eamil: "h@gmail.com"
    }, 
    {
        id: "1",
        eamil: "h@gmail.com"
    },
    {
        id: "1",
        eamil: "h@gmail.com"
    },
    {
        id: "1",
        eamil: "h@gmail.com"
    },
]

user[1].email
// console.log(tinderUser);

// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));/* out-put: [ [ 'id', '123abc' ], [ 'name', 'summy' ], [ 'isLoggedIn', false ] ](first is key second is value) */

// console.log(tinderUser.hasOwnProperty('isLoggedIn'));/* conforming value is exist or not */




/*----------------------------------------- Lacture-18 ---------------------------------------*/


const corse = {
    corsename: "js in hindi",
    price: "999",
    corseInstracter: "hitesh"
}

const {corseInstracter: techer } = corse/* same to "console.log(corse.corseInstracter)" but by this method codes are clear for show and "{corseInstracter: techer }" by this we change name. this method called as distruturing objects  */
console.log(techer);

// {
//     "name": "hitesh",
//     "corsename": "js in hindi",
//     "price": "free"
// }
/* it is a "JSON" formate for objects*/

[
    {},
    {},
    {}
]
/* it is a "JSON" formate for arrays*/


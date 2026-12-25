const user = {

    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username}, welcome to website`);/* "this" is refer corrent contact's */
    }

}

user.welcomeMessage()






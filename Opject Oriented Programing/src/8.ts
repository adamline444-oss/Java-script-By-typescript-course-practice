//#156 - Add To Prototype Chain And Extend Constructors Features

class User  
   {
        u:string ;
        i:number ;
        s:number ;
        constructor
            (username:string , id:number , salary:number )
            {
                this.u = username ;
                this.i = id ;
                this.s = salary +1000;
            } 
    };
let user1 = new User ("adam" , 1 , 5000);
let user2 = new User ("tko" , 2 , 6000);
let user3 = new User ("line" , 3 , 7000);

console.log(user1.u);
console.log(User.prototype);
console.log(user1);

let streone = "adam"

console.log(String.prototype);

//Object.prototype.love =  "adam"

//String.prototype.addDotBeforeAndAfter = function (val) {
// return `.${this}.`;
//};











































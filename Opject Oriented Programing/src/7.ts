//#155 - Prototype Introduction 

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

console.log(User.prototype);

let streone = "adam"

console.log(String.prototype);











































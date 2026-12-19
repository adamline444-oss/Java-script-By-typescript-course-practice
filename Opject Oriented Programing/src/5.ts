//#153 - Class Inheritance  

class User  
   {
        constructor
            (public username:string , public id:number )
            {
                
            };
        sayHello()
            {
                return `Hello ${this.username}`;
            };
    };

class admin extends User
   {
        constructor 
            (public username:string , public id:number , public premissions:boolean )
            {
               super (username , id )
            };
    };

class moderator extends admin
   {
        constructor 
            (public username:string , public id:number , public premissions:boolean , public ability:string)
            {
               super (username , id , premissions)
            };
    };

let u1 = new User ("adam" , 1 );
let u2 = new admin ("line" , 2 , true );
let u3 = new moderator ("tko" , 3 , true , "100%");

console.log(u2.username);
console.log(u1.id);
console.log(u1.sayHello());
console.log("###");
console.log(u2.username);
console.log(u2.id);
console.log(u2.premissions);
console.log(u2.sayHello());
console.log("###");
console.log(u3.username);
console.log(u3.id);
console.log(u3.premissions);
console.log(u3.ability)
console.log(u3.sayHello());


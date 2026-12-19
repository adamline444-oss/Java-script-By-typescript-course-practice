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
console.log(user1.i);
console.log(user1.s);

console.log(user2.u);
console.log(user2.i);
console.log(user2.s);

console.log(user3.u);
console.log(user3.i);
console.log(user3.s);

console.log(user1 instanceof User);
console.log(user1.constructor === User);
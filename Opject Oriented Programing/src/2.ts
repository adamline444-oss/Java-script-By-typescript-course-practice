class User  
   {
        u:string ;
        i:number ;
        s:number ;
        msq :()=> string ;
        constructor
            (username:string , id:number , salary:number )
            {
                this.u = username || "unknown" ;
                this.i = id ;
                this.s = salary <6000 ? salary + 500 : salary ;
                this.msq = function ()
                    {
                        return `Hello ${this.u} your Salary Is ${this.s}`
                    } 
            };
        sayMsq ()
                {
                        return `Hello ${this.u} your Salary Is ${this.s}`
                };
    };
let user1 = new User ("adam" , 1 , 5000);
let user2 = new User ("tko" , 2 , 6000);

console.log(user1.u);
console.log(user1.s);
console.log(user1.msq());
console.log(user1.sayMsq());

console.log(user2.u);
console.log(user2.s);
console.log(user2.msq());
console.log(user2.sayMsq());

class User  
   {
        u:string ;
        i:number ;
        s:number ;
        static userCount :number = 0;
        constructor
            (username:string , id:number , salary:number )
            {
                this.u = username || "unknown" ;
                this.i = id ;
                this.s = salary ;
                User.userCount++;
            };
        static sayHello()
            {
                return `hello in class`;
            };
    };
let user1 = new User ("adam" , 1 , 5000);
let user2 = new User ("tko" , 2 , 6000);
let user3 = new User ("line" , 3 , 7000);

console.log(user1.u);
console.log(user1.s);
console.log(User.userCount);
console.log(User.sayHello());


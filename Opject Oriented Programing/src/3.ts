class User  
   {
        u:string ;
        i:number ;
        s:number ;
        constructor
            (username:string , id:number , salary:number )
            {
                this.u = username || "unknown" ;
                this.i = id ;
                this.s = salary <6000 ? salary + 500 : salary ;
            };
        updateName (newName:string)
            {
                this.u = newName ;
            } 
    };

let user1 = new User ("adam" , 1 , 5000);
console.log(user1.u);
user1.updateName("tko");

let stre1 = "adam";
let stre2 = new String ("elzero");

console.log(typeof stre1);
console.log(typeof stre2);

//console.log( stre1 instanceof String);
console.log( stre2 instanceof String);

console.log( stre1.constructor === String);
console.log( stre2.constructor === String);


//#154 - Class Encapsulation 

class User  
   {
        constructor
            (public username:string , public id:number , private salary:string | number )
            {
                
            };
        getSalary()
            {
                if (typeof this.salary === "string")
                    {
                        return parseInt (this.salary);
                    }
                return this.salary
            };
    };


class admin extends User
   {
        constructor 
            ( username:string ,  id:number ,salary:string | number , public premissions:boolean )
            {
               super (username , id , salary )
            };
    };
let u1 = new User ("adam" , 1 , 5000);
let u2 = new User ("line" , 2 , '10000');

let u3 = new admin ("tko" , 3 ,15000 , true);
let u4 = new admin ("general" , 4 , '20000' , false);

console.log(u1.username);
console.log(u1.id);
console.log(u1.getSalary()/50);

console.log("#######")

console.log(u2.username);
console.log(u2.id);
console.log(u2.getSalary()/50);


console.log("#######")


console.log(u3.username);
console.log(u3.id);
console.log(u4.premissions);
console.log(u3.getSalary()/50);

console.log("#######")

console.log(u4.username);
console.log(u4.id);
console.log(u4.premissions);
console.log(u4.getSalary()/50);

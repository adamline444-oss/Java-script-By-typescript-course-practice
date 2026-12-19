//#118 - Destructuring Objects Part 1

const user:{ theName: string; theAge: number; theTitle: string; theCountry:string; } = 
   {
    theName : "Adam",
    theAge : 24 ,
    theTitle : "Devloper" ,
    theCountry : "Sudan" 
   };

const {theName , theAge , theTitle , theCountry } = user;

console.log(theName);
console.log(theAge);
console.log(theTitle);
console.log(theCountry);

console.log('##############');

const user2:{ thename: string; theage: number; thetitle: string; thecountry:string; } = 
   {
    thename : "Osama",
    theage : 39 ,
    thetitle : "Devloper" ,
    thecountry : "Egypt" 
   };

const {thename , theage, thecountry } = user2;

console.log(thename);
console.log(theage);
console.log(thecountry);
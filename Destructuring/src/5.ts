//#119 - Destructuring Objects Part 2 

const user:{ theName: string; theAge: number; theTitle: string; theCountry:string;  theColour?: string; } = 
   {
    theName : "Adam",
    theAge : 24 ,
    theTitle : "Devloper" ,
    theCountry : "Sudan" ,
    
   };

const {theName:n , theAge:a , theTitle:t , theCountry , theColour:c = "Red"} = user;

console.log(n);
console.log(a);
console.log(t);
console.log(theCountry);
console.log(c);

console.log('##############');


const user2:{ thename: string; theage: number; thetitle: string; thecountry:string; skills :{html:boolean ; css:boolean ; javascript:boolean ; }} = 
   {
    thename : "Osama",
    theage : 39 ,
    thetitle : "Devloper" ,
    thecountry : "Egypt" ,
    skills:{
    html:true ,
    css:true ,
    javascript:true ,
        }
   };

const {thename , theage, thecountry , skills: {html , css}} = user2;

const {html:skillone , css:skilltow} = user2.skills
console.log(thename);
console.log(theage);
console.log(thecountry);
console.log(html);
console.log(css);
console.log(skillone);
console.log(skilltow);

const book = { title: "JS", pages: 300 };
const { title, pages } = book;
const { title: bookTitle } = book;

console.log(title);
console.log(pages);
console.log(bookTitle);

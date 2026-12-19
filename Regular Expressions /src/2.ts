//#135 - Regular Expressions - Modifiers

 //search method used  
 //Match



let myString = "Adam Abdalkareem adam Idriss Tko Omer";

//syntax
// 1/pattern/modifiers(s)

let regex1 = /Adam/ 

console.log(myString.match(regex1));
console.log("#".repeat(20));


// 2/new RegExp "pattern" / "modifiers(s)"" 

let regex2 = new RegExp ("adam") 
console.log(myString.match(regex2));
console.log("#".repeat(20));

//Modifires => flags 
//1.i = > case insensative

let regex3 = /adam/i 

console.log(myString.match(regex3));
console.log("#".repeat(20));


//2.g => Global

let regex4 = /adam/ig

console.log(myString.match(regex4));
console.log("#".repeat(20));

//3.m => multilines 

console.log(myString.match(regex1)); 
console.log("#".repeat(20));








































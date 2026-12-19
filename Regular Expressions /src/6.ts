//#139 - Regular Expressions - Character Classes Part 2

let names = "Sayed 1Spam 2Spam 3Spam Spam4 Spam5 Osama Ahmed Aspamo";

//Character Classes  

//1. \b => matches at the beginning or end of a word.

let bBegining = /\bspam/ig;
let bEnding = /spam\b/ig;
let bBeginingAndEnding = /(\bspam|spam\b)/ig;

console.log(names.match(bBegining));
console.log(names.match(bEnding));
console.log(names.match(bBeginingAndEnding));
console.log("#".repeat(20));

//\B => matches NOT at the beginning/end of a word.

let notBegining = /\Bspam/ig;
let notEnding = /spam\B/ig;
let notBeginingAndNotEnding = /(\Bspam|spam\B)/ig;


console.log(names.match(notBegining));
console.log(names.match(notEnding));
console.log(names.match(notBeginingAndNotEnding));
console.log("#".repeat(20));

//test

console.log(/(\bspam|spam\b)/ig.test("Osama"));
console.log(/(\bspam|spam\b)/ig.test("1Spam"));
console.log(/(\bspam|spam\b)/ig.test("Spam1"));

































//#138 - Regular Expressions - Character Classes Part 1

//Charcter Classes 

let email = 'O@@@g...com O@g.com O@g.net A@Y.com O-g.com o@s.org 1@1.com';

//1.  .  =>  Matches Any Charcter  , Except newline or other line terminates 

let dot = /./g;

console.log(email.match(dot));
console.log("#".repeat(20));

//2. \w => matches word characters. [a-z, A-Z, 0-9 And Underscore]

let word = /\w/g;

console.log(email.match(word));
console.log("#".repeat(20));

//3. \W => matches Non word characters

let nonWord = /\W/g;

console.log(email.match(nonWord));
console.log("#".repeat(20));

//4. \d => matches digits from 0 to 9.

let nums = /\d/g;

console.log(email.match(nums));
console.log("#".repeat(20));

//5. \D => matches non-digit characters.

let NotNums = /\D/g;

console.log(email.match(NotNums));
console.log("#".repeat(20));


//6. \s => matches whitespace character.

let whitespace = /\s/g;

console.log(email.match(whitespace));
console.log("#".repeat(20));

//7. \S => matches non whitespace character.

let nonWhitespace = /\S/g;

console.log(email.match(nonWhitespace));
console.log("#".repeat(20));

//email valid 

let validEmail = /\w@\w.(com|org|net)/g;

console.log(email.match(validEmail));
















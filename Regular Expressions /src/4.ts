//#137 - Regular Expressions - Ranges Part 2 

let myString = "AaBbcdefG123!234%^&*"

//[a-z] 

let aTozSmall = /[a-z]/g

console.log(myString.match(aTozSmall));
console.log("#".repeat(20)); 

//[A-Z] 

let aTozCapital = /[A-Z]/g

console.log(myString.match(aTozCapital));
console.log("#".repeat(20));

//[abc]

let AandBandC = /[abc]/g

console.log(myString.match(AandBandC));
console.log("#".repeat(20));

//[^abc]

let NotAandBandC = /[^abc]/g

console.log(myString.match(NotAandBandC));
console.log("#".repeat(20));

//[A-Z] && [a-z]

let allLetters = /[A-Z  a-z ]/g

console.log(myString.match(allLetters));
console.log("#".repeat(20));

//^[A-Z] && [a-z]

let numsAndSpecials = /[^A-Z  a-z ]/g

console.log(myString.match(numsAndSpecials));
console.log("#".repeat(20));

//=> specials

let specials = /[^A-Z  a-z 0-9]/g

console.log(myString.match(specials));
console.log("#".repeat(20));


















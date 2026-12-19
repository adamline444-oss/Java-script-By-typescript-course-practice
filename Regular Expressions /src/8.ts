//#141 - Regular Expressions - Quantifiers Part 2 

let serials = "S100S S3000S S50000S S950000S";

//Quantifiers
//  n{x}   => Number of

let xReq = /S\d{3}S/g;

console.log(serials.match(xReq));
console.log("#".repeat(20));

//n{x,y} => Range

let xAndyReq = /S\d{4,5}S/g;

console.log(serials.match(xAndyReq));
console.log("#".repeat(20));

//n{x,}  => At Least x 

let xAndInfintyYReq = /S\d{4,}S/g;

console.log(serials.match(xAndInfintyYReq));
console.log("#".repeat(20));




































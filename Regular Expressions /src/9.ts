//#142 - Regular Expressions - Quantifiers Part 3

let myString = "We Love Programming";
let names = "1OsamaZ 2AhmedZ 3Mohammed 4MoustafaZ 5GamalZ";

//Quantifiers
//1.  $  => End With Something

let EndWithSomething = /ing$/ig;

console.log(EndWithSomething.test(myString));
console.log("#".repeat(20));


//2.  ^  => Start With Something

let StartWithSomething = /^we/ig;

console.log(StartWithSomething.test(myString));
console.log("#".repeat(20));


//3.?= => Followed By Something

let FollowedBySomething = /\d\w{5}(=?z)/ig;

console.log(names.match(FollowedBySomething));
console.log("#".repeat(20));

//4. ?! => Not Followed By Something  

let NotFollowedBySomething = /\d\w{8}(?!z)/ig;

console.log(names.match(NotFollowedBySomething));
console.log("#".repeat(20));




























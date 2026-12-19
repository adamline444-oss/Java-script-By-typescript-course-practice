//#136 - Regular Expressions - Ranges Part1

//( X | Y ) => X or Y

let food = "Pizaa Burger Chicken Fish Salad Lamp"

let regexFood = /( chicken | lamp | fish )/i ;
console.log(food.match(regexFood));
console.log("#".repeat(20));

// [0-9] => 0 to 9

let nums = "123456789"

let regexNums = /[0-9]/g ;

console.log(nums.match(regexNums));
console.log("#".repeat(20)); 

//[0-9] => Any Charcter Not 0 To 9

let NotNums = "12@3%&4*56^789"

let regexNotNums = /[^0-9]/g ;

console.log(NotNums.match(regexNotNums));
console.log("#".repeat(20)); 


//Pracice

let practice = "os1 os2 os10 os8 os0 os3 os4 os8os ";

let regexPractice = /os[5-9]os/g;

console.log(practice.match(regexPractice));
console.log("#".repeat(20));














//#132 - Spread Syntax And Use Cases

/*
  Spread Operator => ...Iterable
  "Allow Iterable To Expand In Place"
*/

// Spread With String => Expand String

console.log("osama");
console.log(..."osama");
console.log([..."osama"]);
console.log("#".repeat(20));

// Concatenate Arrays

let arr1 = [ 1 , 2 , 3 ];
let arr2 = [4 , 5 , 6];

let arr3 = [...arr1 , ...arr2]

console.log(arr3);
console.log("#".repeat(20));

// Copy Array

let Arr = [ 20 , 30 , 40  ,50  , 60]

let coppyArr = [...Arr];

console.log(coppyArr);
console.log("#".repeat(20));


// Push Inside Array

let arr4 = [1 , 2 , 5]

let arr5 = [ 3 , 4]

arr4.push(...arr5)

console.log(arr5)
console.log("#".repeat(20));

// Use With Math Object

let arr6 = [500 , 100 , 200 , 100 , 560 , 340 ]

let result = Math.min(...arr6);

console.log(result);
console.log("#".repeat(20));



// Spread With Objects => Merge Objects

let obbj1 = {
    a:1 , 
    b:2 
};

let obbj2 = {
    c:3 , 
    d:4 
};


let obbj3 = {...obbj1 , ...obbj2};

console.log(obbj3);  
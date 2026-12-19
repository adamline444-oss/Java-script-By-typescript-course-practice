//#116 - Destructuring Arrays Part 2

let myFriends: (string | (string | string[])[])[] = ["Ahmed", "Sayed", "Ali", ["Shady", "Amr", ["Mohamed", "Gamal"]]];

//challenge
let a ; // shady
let b ; // gamal

[ , , ,[a , ,[, b]]] =  myFriends;
console.log(a);
console.log(b);



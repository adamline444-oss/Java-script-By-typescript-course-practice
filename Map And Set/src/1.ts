//#123 - Set Data Types And Methods

let myData = [1 , 1 , 1 , 2 , 3 , "A"];

//let myUniqueData = new Set([1 , 1 , 1 , 2 , 3]);
//let myUniqueData = new Set(myData);
let myUniqueData = new Set().add(1).add(1).add(1).add(2).add(3).add("A");

console.log(myData);
console.log(myUniqueData);
console.log(myUniqueData.size);
console.log(myUniqueData.has("A"));
myUniqueData.delete(2); 
console.log(myUniqueData);
myUniqueData.clear();
console.log(myUniqueData);






































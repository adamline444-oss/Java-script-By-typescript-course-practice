//#126 - Map Methods 



//#- Map Data Type #

//*1.Methods *

//--- set
let myMap = new Map<string | number | boolean | Function | object, string>();
myMap.set(10, "number");
myMap.set("Name", "string");
myMap.set(false, "boolean");

console.log(myMap);
console.log("#################");


let myMap2 = new
 Map <string | number | boolean | Function |object  , string >([
  [10, "Number"],
  ["Name", "String"],
  [false, "Boolean"],
]);






//--- get
console.log(myMap.get(10));
console.log(myMap.get("Name"));
console.log(myMap.get(false));
console.log("#################");

//--- has
console.log(myMap.has("Name"));
console.log(myMap.has("name"));
console.log("#################");

//--- delete
console.log(myMap.delete(false));
console.log(myMap);
console.log("#################");

//--- clear
console.log(myMap.clear());
console.log(myMap);
console.log("#################");

// 2.Properties
// --- size
console.log(myMap.size)
console.log("#################");

//#127 - Map Vs WeakMap 

let mapUser : { theName: string } | null = {theName : "adam"}; 

let myMap = new Map ();

myMap.set(mapUser , "object value");

mapUser = null; 

console.log(myMap); 
console.log("#".repeat(20));

let weakmapUser : { theName: string } | null = {theName : "line"}; 

let myWeakmap = new WeakMap ();

myWeakmap.set(weakmapUser , "object value");

weakmapUser = null;



console.log(myWeakmap);











//#125 - Map Data Type Vs Object 

let myObject = {};

let myEmptyobject = Object.create(null);



let myMab = new Map ();

console.log(myObject);
console.log(myEmptyobject);
console.log(myMab);                             


let myNewobject = 
    {
        10 : "number" ,
      //"10": "string" 
    };

let myNewMap = new Map (); 
myNewMap.set(10 , "number");
myNewMap.set("10" , "string");
myNewMap.set(true , "boolean");
myNewMap.set({a:22 ,  B:33} , "object");
myNewMap.set(function myFuncn ():void {} , "function");

console.log(myNewobject[10]);
console.log(myNewMap.get(10));
console.log(myNewMap.get("10"));

console.log(myNewobject);
console.log(myNewMap);
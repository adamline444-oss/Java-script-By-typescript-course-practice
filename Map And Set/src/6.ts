//#128 - Array.from Method  

//Array Methods
  //- Array.from(Iterable, MapFunc, This)
//--- String Numbers
console.log(Array.from("adam"));

console.log(Array.from("12345"));

console.log("#".repeat(20));
//--- Using The Map Function
console.log ( Array.from ( "1234567" , function  (n) {+n + +n} ) );
console.log("#".repeat(20));
//--- Arrow Function

console.log(Array.from("1234567" , (n) => +n + +n ))
console.log("#".repeat(20));
//--- Variable

let nums:number[] = [1 , 1 , 2 , 2 , 3 , 4 , 5] //Array

let arrayToSet = new Set (nums);  //Array To Set (object)

let setToArray = Array.from(arrayToSet); //Return From Set (object) To Array

console.log(arrayToSet);
console.log(setToArray);
console.log("#".repeat(20));
//console.log([...new Set(nums)]); // Future

//--- Shorten The Method + Use arguments
// .....arg this is rest arguments
function testargs (...arg:(string | number)[]) { return arg}  

console.log(testargs("adam" , "line" , "tko" , 1 , 2 , 3))
console.log("#".repeat(20)); 









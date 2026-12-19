//#131 - Array.every Method


/*
  Array Methods
  - Array.some(CallbackFunc(Element, Index, Array), This Argument)
  --- CallbackFunc => Function To Run On Every Element On The Given Array
  ------ Element => The Current Element To Process
  ------ Index => Index Of Current Element
  ------ Array => The Current Array Working With
  --- This Argument => Value To Use As This When Executing CallbackFunc
  --
  Using
  - Check if Element Exists In Array
  - Check If Number In Range
*/

let mynumber = 5;

let nums = [1, 2 , 3 , 4 , 5 , 6 , 7 , 8 , 9 , 10]


let checkNums1 = nums.some(function  (element:number ,index:Number , arr:number[]) { console.log(element); return element > 5} );

console.log(checkNums1);

let checkNums2 = nums.some(function  (this:number , element:number ,index:Number , arr:number[]) { return  element > this} ,mynumber );

console.log(checkNums2);

function chekValues (array:number [] , value:number){
    return array.some (function (element) {return element === value }) 
};

console.log(chekValues(nums , 20));
console.log(chekValues(nums , 5));


type Range = {
  min: number;
  max: number;
};

let range: Range = { min: 10, max: 20 };

let checkNumberInRange = nums.some(function (this: Range, element: number) {
  return element >= this.min && element <= this.max;
}, range);

console.log(checkNumberInRange);











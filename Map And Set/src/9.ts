//#131 - Array.every Method

/*
  Array Methods
  - Array.every(CallbackFunc(Element, Index, Array), This Argument)
  --- CallbackFunc => Function To Run On Every Element On The Given Array
  ------ Element => The Current Element To Process
  ------ Index => Index Of Current Element
  ------ Array => The Current Array Working With
  --- This Argument => Value To Use As This When Executing CallbackFunc
  --
*/

let mynumber = 15
type locationType = {15 :string ; 20 :string ;25 :string ; 30 : string ;40 : string ; } 


let locations :locationType  = {
    15 : "sudan" , 
    20:"libya"   ,
    25:"egypt"  ,
    30: "qatar" , 
    40: "iraq"
}
 
let objectToarray = Object.keys(locations);

console.log(objectToarray);

let stringArrayToNumberArray = objectToarray.map( function (e) { return +e })

console.log(stringArrayToNumberArray);

let check = stringArrayToNumberArray.every( function ( this:number , e :number ) { return e > this } , mynumber);

console.log(check);


























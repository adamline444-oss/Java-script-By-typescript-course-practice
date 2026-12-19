//#071 - Higher Order Functions - Map

let myNums = [1 , 2 , 3 , 4 , 5 , 6];
let newArray:number[] = [];

for (let i = 0 ; i < myNums.length ; i++)
    {
        newArray.push(myNums[i] + myNums[i]);
    };

console.log(newArray); 

console.log('#######');

let addSelfp = myNums.map( function(this:any , element:number , index:number , array:number[])
    {
        console.log(`Current Element =>  ${element}`)
        console.log(`Current Index =>  ${index}`)
        console.log(`Current Array =>  ${array}`)
        //element + element
    } 
);

console.log(addSelfp); 

console.log('#######'); 

let addSelf = myNums.map( function(element:number)
    {
        return element + element
    }
);

console.log(addSelf); 

console.log('#######'); 

let addSelfa = myNums.map((element:number) => 
    {
        return element + element
    }
);

console.log(addSelfa); 

console.log('#######'); 

function addition (element:number)
    {
        return element + element
    };

let add = myNums.map(addition);

console.log(add);




//#072 - Higher Order Functions - Map Practice 

let swappingCases:string = "elZERo";
let ivertedNumbers:number [] = [ 1 , 10 -100 , -16 , 15 , 30 , -20 ]
let ingoreNumbers:string | number= "ad125a85m52";

let sw:string = swappingCases.split("").map((element:string) => element === element.toUpperCase() ? element.toLowerCase()  : element.toUpperCase()).join("");
console.log(sw);

console.log('#######');


let inv:number[] = ivertedNumbers.map((element:number) => -element); 
console.log(inv);

console.log('#######');


let ing:string = ingoreNumbers.split("").map((element:string) => isNaN(parseInt(element)) ? element : "").join("");
console.log(ing);
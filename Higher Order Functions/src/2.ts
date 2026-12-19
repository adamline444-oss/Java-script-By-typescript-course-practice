//#073 - Higher Order Functions - Filter

let friends = ["Adam" , "Line" , "Alshabah" , "Tko" , "General" ,"Marco"];
let numbers = [11 , 20 ,5 ,1 ,15  , 80 ,100];

let filterFriends:string[] = friends.filter((element:string) => element.startsWith("A"));
let filterNumbers:number[] = numbers.filter((element:number) => element % 2 === 0 );

console.log(filterFriends);
console.log(filterNumbers);

console.log("####################################################################################################################################");
//#074 - Higher Order Functions - Filter Practice


//filter string +  multiply

let mix:string  = "A13BS2ZX";

let filterString : string[]= mix.split("").filter((element:string) => !isNaN(parseInt(element)));
console.log(filterString);

let stringToNumber:number[]= filterString.map((element:string) => parseInt(element));
console.log(stringToNumber);

let mapMultiply:number[] = stringToNumber.map((element:number) =>  element * element)
console.log(mapMultiply);



let filterString1 :  number [] | string[] = mix.split("").filter((element:string) => !isNaN(parseInt(element))).map((element:string) => parseInt(element)).map((element:number) =>  element * element)

console.log(filterString1);

//#075 - Higher Order Functions - Reduce;

let nums:number[] = [10 , 20 , 15 , 30];

let add:number = nums.reduce((accu:number , cu:number , index:number , arr:number[]) => 
    {
    console.log(`Acc => ${accu}`);
    console.log(`Current Element => ${cu}`);
    console.log(`Current Element Index => ${index}`);
    console.log(`Array => ${arr}`);
    console.log('##############');
    return (accu + cu) 
    } ,5);
console.log(add);


//#076 - Higher Order Functions - Reduce Practice 

let  theBiggest:string[] = ["Cairo" , "Riadh" , "Khartoum" , "Algeria" ,"Bagdhad" ];

let big:string = theBiggest.reduce((accu , cu) => accu.length > cu.length ? accu : cu);
console.log(big);

let removeChars:string[] = ["@" , "A"  , "*"  , "!", "D"  , "A"  , "&" , "$"  , "#"  , "+" , "-"  , "="  , "M"] 
    
let word = removeChars.filter((element:string) => 
    {
    return !element.startsWith("@") &&
    !element.startsWith("*") &&
    !element.startsWith("!") &&
    !element.startsWith("&") &&
    !element.startsWith("$") &&
    !element.startsWith("#") &&
    !element.startsWith("+") &&
    !element.startsWith("-") &&
    !element.startsWith("=") ;
    }
).reduce((accu:string , cu:string) => accu+cu )
console.log(word);
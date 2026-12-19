//#143 - Regular Expressions - Replace With Pattern

let txt = "We Love Programming And @ Because @ Is Amazing";

//- replace

let replaceReg = /@/i

console.log(txt.replace("@" , "Java script"))
console.log(txt.replace(replaceReg , "Java script"));
console.log("#".repeat(20));

//- replaceAll 

let replacAlleReg = /@/ig

console.log(txt.replaceAll("@" , "Java script"))
console.log(txt.replaceAll(replacAlleReg , "Java script"));
console.log("#".repeat(20));









































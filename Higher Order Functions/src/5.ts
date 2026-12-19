//#078 - Higher Order Functions - Challenge

let myString:string = "1,2,3,EE,1,z,e,r,o,_,W,e,b,_,S,c,h,o,o,l,2,0,Z"; 
/*
let solution:string =  myString.split("").map((element:string) => 
    {
        if (!isNaN(parseInt(element))) {
      return ""; 
    }
    console.log(element)
    console.log('##############');
    if (element === "EE") {
      return "EL"; 
    }
    return element;
    console.log(element)
    console.log('##############');
    }
    ).join("").filter((element) => 
    {
    return !element.startsWith("_") &&
    !element.startsWith(",") &&
    !element.startsWith("Z") 
    console.log(element)
    console.log('##############');
    }
).join("")

console.log(solution)*/

 

let solution: string = myString
  .split(",") // ⚠️ تنبيه هام: استخدم split(",") وليس split("")
  .map((element: string) => {
    // التحقق من الأرقام
    if (!isNaN(parseInt(element))) {
      return ""; 
    }
    
    // التحقق من EE واستبدالها
    if (element === "EE") {
      return "EL"; 
    }
    
    // إبقاء باقي العناصر كما هي
    return element;
  })
  .filter((element: string) => {
    return element !== "_" && element !== "," && element !== "Z";
  })
  .join("");

console.log(solution); // ElzeroWebSchool
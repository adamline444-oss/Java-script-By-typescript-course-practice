//#159 - Date And Time Introduction


let dateNow = new Date () ;

console.log(dateNow); 
console.log("#".repeat(20));

console.log(Date.now()); // time by mileseconds since 1970
console.log("#".repeat(20));

let mileseconds = Date.now();
console.log(mileseconds); 
console.log("#".repeat(20));

let seconds =  mileseconds/1000 ;
console.log(seconds);
console.log("#".repeat(20));

let minutes =  seconds/60 ;
console.log(minutes);
console.log("#".repeat(20));

let hours = minutes / 60 ;
console.log(hours);
console.log("#".repeat(20));

let days = hours / 24 ;
console.log(days);
console.log("#".repeat(20));

let weeks = days / 7 ;
console.log(weeks);
console.log("#".repeat(20));

let months = days / 30 ;
console.log(months);
console.log("#".repeat(20));

let years = days / 365.25 ;
console.log(years);
console.log("#".repeat(20));







//#160 - Get Date And Time 



  //Date And Time
 
  let dateNow:Date = new Date();
  let birthday:Date = new Date("Apr 10 , 2002");
  let dateDiff:number = dateNow.getTime() - birthday.getTime() ;

console.log(dateNow);
console.log(dateDiff);
console.log(dateDiff / 1000 / 60 / 60 / 24 / 365);
console.log("#".repeat(20));


 //- getTime() => Number Of Milliseconds

console.log(dateNow.getTime());
console.log("#".repeat(20));



  //- getDate() => Day Of The Month

console.log(dateNow.getDate());
console.log("#".repeat(20));


  //- getFullYear()

console.log(dateNow.getFullYear());
console.log("#".repeat(20));

  //- getMonth() => Zero Based

console.log(dateNow.getMonth());     // [index 0 = (januray) , index 1 = (february), index  2 = (mars) , ......]
console.log("#".repeat(20));

  //- getDay() => Day Of The Week

console.log(dateNow.getDay());        // [index 0 = (sunday) , index 1 = (monday), index  2 = (tuesday) , ......]
console.log("#".repeat(20));


  //- getHours()

console.log(dateNow.getHours());
console.log("#".repeat(20));



   //- getMinutes()

console.log(dateNow.getMinutes());
console.log("#".repeat(20));


  //- getSeconds()

console.log(dateNow.getSeconds());
console.log("#".repeat(20));






























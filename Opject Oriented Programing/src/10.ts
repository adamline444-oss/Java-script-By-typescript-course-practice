//#158 - Object Meta Data And Descriptor Part 2 


//#157 - Object Meta Data And Descriptor Part  

let myObject:{a:number , b:number, c:number , d?:number , f? : number} = {
    a :1 ,
    b :2 ,
    c : 3 ,
};


Object.defineProperties( myObject , {
    d:{
        configurable : true ,
        value        : 4    ,
    } ,
    f:{
        configurable : true  ,
        value        : 5 ,
    }
});

console.log(myObject);
console.log(Object.getOwnPropertyDescriptors(myObject));
console.log(Object.getOwnPropertyDescriptor(myObject , "f"));









































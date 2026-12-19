//#157 - Object Meta Data And Descriptor Part  

let myObject:{a:number , b:number, c:number , d?:number} = {
    a :1 ,
    b :2 ,
    c :3
};

Object.defineProperty(
    myObject ,
    "d" ,
    {
        writable     : true ,  
        enumerable   : true ,
        configurable : false ,
        value        : 4
    }
);


Object.defineProperty(myObject, "d", {
    writable    : true,
    enumerable  : true,
    configurable: false,  // Cannot redefine property
    value       : 4,
});


myObject.d = 100;

console.log(myObject);

//console.log(delete myObject.d);

for (const [key, value] of Object.entries(myObject)) {
  console.log(key, value);
};















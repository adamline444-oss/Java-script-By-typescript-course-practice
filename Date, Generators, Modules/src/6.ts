//#164 - Generator Function Introduction


function* generateNumbers (){
    yield 1 ;
    console.log("hello adam") ;
    yield 2 ;
    yield 3 ;
    yield 4   ;
    yield 5  ; 
};

let generate = generateNumbers ();

//- Generator Function Run Its Code When Required. 

console.log(generate);

//- Generator Function Return Special Object [Generator Object]

console.log(typeof generate);

//- Generators Are Iterable

console.log(generate.next());
console.log(generate.next());
console.log(generate.next());
console.log(generate.next());
console.log(generate.next());
console.log(generate.next());

for (let value of generateNumbers()) {
  console.log(value);
}

for (let value of generate) {
  console.log(value);
}


//#165 - Delegate Generator Function.


function* generateNumbers1 () {
    yield  1 ;
    yield 2 ;
    yield 3 ;
};

function* generateString1 (){
    yield  "A" ;
    yield  "B"  ;
    yield  "C"   ;
};


function* generateAll1 () {
    yield* generateNumbers1() ;
    yield* generateString1 ()  ;
    yield [ 4 , 5 , 6] ;   //  yield* [ 4 , 5 , 6] ; ALL THE ARRAY INDEX  WILL BE ABEAR IN THREE LINES 
};


const generator1 = generateAll1();

console.log(generator1.next()); 
console.log(generator1.next()); 
console.log(generator1.next()); 
console.log(generator1.next()); 
console.log(generator1.next()); 
console.log(generator1.next()); 
console.log(generator1.next()); 
console.log(generator1.next()); 
console.log("#".repeat(66));


function* generateNumbers2 () {
    yield  7 ;
    yield 8 ;
    yield 9 ;
};

function* generateString2 (){
    yield  "D" ;
    yield  "E"  ;
    yield  "F"   ;
};


function* generateAll2 () {
    yield* generateNumbers2() ;
    yield* generateString2 ()  ;
    yield* [ 10 , 11 , 12] ;   
};


const generator2 = generateAll2();

console.log(generator2.next()); 
console.log(generator2.next()); 
console.log(generator2.next()); 
console.log(generator2.next()); 
console.log(generator2.next()); 
console.log(generator2.next()); 
console.log(generator2.return(console.log("return is here generate stop now")));
console.log(generator2.next()); 
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());


//#166 - Generate Infinite Numbers  


function* generateNumbers () {
    yield  1 ;
    yield 2 ;
    return 5 ;
    yield 3 ;
    yield 4 ;
};


//- Generate Infinite Numbers  

function* generateInfintyNumbers () {
    let index = 0 ;
    while (true) {
        yield index++
    };
};

let generator2 = generateInfintyNumbers () ;
console.log(generator2.next()); 
console.log(generator2.next()); 
console.log(generator2.next()); 
console.log(generator2.next()); 
console.log(generator2.next()); 
console.log(generator2.next()); 
console.log(generator2.next()); 
console.log(generator2.next()); 


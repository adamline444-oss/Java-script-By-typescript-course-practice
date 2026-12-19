//#115 - Destructuring Arrays Part 1

let myFriends:string[] = ["Ahmed Mohyeldin" , "Ahmed Sko" , "Monzir Elsadig" , "Mohammed Elnor"];

let a ;
let b;
let c ;
let d ;

let e ;
let f;
let g ;

let h ;
let i;
let j ;
let k ;
let l ;

let m ;
let n ;
let o ;
let p ;

let r ;
let s;
let t ;
let u;
[a , b , c , d] = myFriends;
console.log(a);
console.log(b);
console.log(c);
console.log(d);

console.log('##############');

[e , f , g ] = myFriends;
console.log(e);
console.log(f);
console.log(g);

console.log('##############');

[h , i , j , k , l] = myFriends;
console.log(h);
console.log(i);
console.log(j);
console.log(k);
console.log(l);

console.log('##############');

[m , n , o , p = "unknown"] = myFriends;
console.log(m);
console.log(n);
console.log(o);
console.log(p);

console.log('##############');

[r , s ,  , u = "unknown"] = myFriends;
console.log(r);
console.log(s);
console.log(u);




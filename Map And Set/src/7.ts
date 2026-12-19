//#129 - Array.copyWithin Method  

let arr1 = [1, 2, 3, 4, 5];
arr1.copyWithin(0, 3);
console.log(arr1);

let arr2 = ['A', 'B', 'C', 'D', 'E'];
arr2.copyWithin(2, 0);
console.log(arr2);


let arr3 = [10, 20, 30, 40, 50];
arr3.copyWithin(1, 3, 4);
console.log(arr3);

let arr4 = [1, 2, 3, 4, 5, 6];
arr4.copyWithin(0, -2);
console.log(arr4);

let arr5 = ['A', 'B', 'C', 'D', 'E', 'F'];
arr5.copyWithin(3, -3, -1);
console.log(arr5);

let arr6 = [10, 20, 30, 40, 50];
arr6.copyWithin(-3, 0, 2);
console.log(arr6);

let arr7 = [1, 2, 3, 4, 5, 6, 7];
arr7.copyWithin(2, 4, 6);
console.log(arr7);

let arr8 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
arr8.copyWithin(1, -4, -2);
console.log(arr8);

let arr9 = [1, 2, 3, 4, 5];
arr9.copyWithin(0, 2, 4);
arr9.copyWithin(3, 0, 2);
console.log(arr9);

let arr10 = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(arr10.copyWithin(3, 6 ));
console.log(arr10.copyWithin(3, -2 ));
console.log(arr10.copyWithin(3, 6, 8 ));
//[1, 2, 3, 7, 8, 6, 7, 8]

let arr11 = ['X', 'Y', 'Z', 'W', 'V'];
arr11.copyWithin(0, -3, -1);
console.log(arr11);

let arr12 = [1, 2, 3, 4, 5, 6];
arr12.copyWithin(3, 0, 2);
arr12.copyWithin(0, 4);
console.log(arr12);











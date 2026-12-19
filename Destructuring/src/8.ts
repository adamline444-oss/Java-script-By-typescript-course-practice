//#122 - Destructuring Challenge

/*
  Destructuring
  - Challenge
*/

let chosen = 2; // 

let myFriends: { 
  title: string; 
  age: number; 
  available: boolean; 
  skills: string[]; 
}[] = [
  { title: "Osama", age: 39, available: true, skills: ["HTML", "CSS"] },
  { title: "Ahmed", age: 25, available: false, skills: ["Python", "Django"] },
  { title: "Sayed", age: 33, available: true, skills: ["PHP", "Laravel"] },
];

const {
  title: name,
  age,
  available,
  skills: [, skillTwo]  
} = myFriends[chosen - 1]; 

console.log(name);
console.log(age);
console.log(available ? "Available" : "Not Available");
console.log(skillTwo);


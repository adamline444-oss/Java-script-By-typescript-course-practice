//#117 - Destructuring Arrays Part 3 - Swap Variables 

let sportGame:string = "clash of clans";
let strategyGame:string = "fifa 17"

//save sportGame value in defaultGame 
let defaultGame:string = sportGame //  clash of clans

//change sportGame value 
sportGame = strategyGame // fifa 17 


//change strategyGame value 
strategyGame = defaultGame // clash of clans

console.log(defaultGame);
console.log(sportGame);
console.log(strategyGame);

console.log('##############');

let AdventureGame:string = "GTA 5";
let actionGame:string = "subway";

([AdventureGame , actionGame ] = [actionGame , AdventureGame])

console.log(AdventureGame);
console.log(actionGame);
//#121 - Destructuring Mixed Content

const user:{ theName: string; theAge: number; theTitle: string; theCountry:string;  theColour?: string; skills:string[] ; theAddres :{egypt:string ; ksa:string ; }} = 
    {
        theName : "Adam",
        theAge : 24 ,
        theTitle : "Devloper" ,
        theCountry : "Sudan" ,
        skills:["HTML" , "CSS" , "JAVA SCRIPT"] ,
        theAddres:
            {
                egypt:"Cairo" ,
                ksa:"Riadh" ,
            }
    };


const {theName:n , theAge:a , skills:[one , tow , three] , theAddres:{egypt:e}} = user ;
console.log(n);
console.log(a);
console.log(one);
console.log(tow);
console.log(three);
console.log(e);



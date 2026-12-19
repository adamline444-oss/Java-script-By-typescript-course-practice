//#120 - Destructuring Function Parameters 


const user:{ theName: string; theAge: number; theTitle: string; theCountry:string;  theColour?: string; skills :{html:boolean ; css:boolean ; javascript:boolean ; }} = 
   {
    theName : "Adam",
    theAge : 24 ,
    theTitle : "Devloper" ,
    theCountry : "Sudan" ,
    skills:{
    html:true ,
    css:true ,
    javascript:true ,
        }
   };

getUser(user);
   
function getUser (obj:any) 
    {
        console.log(obj.theName);
        console.log(obj.theAge);
        console.log(obj.skills.css);
    }
console.log('##############');

const user2:{ thename: string; theage: number; thetitle: string; thecountry:string; skills :{html:boolean ; css:boolean ; javascript:boolean ; }} = 
   {
    thename : "Osama",
    theage : 39 ,
    thetitle : "Devloper" ,
    thecountry : "Egypt" ,
    skills:{
    html:true ,
    css:true ,
    javascript:true ,
        }
   };


getUser2(user2);
   
function getUser2 ({thename , theage , skills: {css}} = user2) 
    {
        console.log(thename);
        console.log(theage);
        console.log(css);
    }

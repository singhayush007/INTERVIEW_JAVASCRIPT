// Block Varibale shadowing
/*
let alpha = 50;

{
    let alpha = 100;
    console.log(alpha);
}
*/



// Functional variable Shadowing
/*
let alpha = 99 ;
function greet(){
    let alpha = 99;
    console.log(alpha)
}
greet()
*/

// Illegal Vairbale Shadowing and Legal Varibale Shadowing


// Legal Shadowing
/*
var a = 5 ;

{
    var a = 10;
    console.log(a)
}
*/

// Illegal Shadowing 
/*
let a = 5 ;
{
    var a = 10;
    console.log(a)
}
*/




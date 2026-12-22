/*function test(){
    console.log(a)
    let a = 10;
    console.log(a);
}

test();
*/

/*
function test(){
    var a = 10;
    console.log(a)

    let b = 20;
    console.log(b)
}

test()
*/




var a = 10;

function first() {
    var x = 1;
    second();
    console.log(x);
}

function second() {
  let y = 2;
  third();
  console.log(y);
}

function third (){
    var z = 3;
    console.log(z)
}

first()

console.log(a)
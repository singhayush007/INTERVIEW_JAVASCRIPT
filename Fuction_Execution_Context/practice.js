/*
console.log(a);

greet();

var a = 10;

function greet() {
    console.log("Hello");
}

var greet2 = function() {
    console.log("Hi");
};

greet2();
*/

/*
var a= 10;

function outer(){
  var b = 20;
  let c = 30;

  function inner(){
    var d = 40;
    let e = 50;

    console.log(a);
    console.log(b);
    console.log(c);
    console.log(d);
    console.log(e);
  }
  inner()
}

outer()
*/

/*
foo ();

var foo = function(){
  console.log("A")
};

function foo() {
  console.log("B")
}

foo();

var foo = function () {
  console.log("C")
};

foo();
*/

/*
console.log(foo);

var foo = function (){
  console.log('A')
};

foo();

function foo(){
  console.log('B')
}

foo();
*/

/*
var a = 10;

function test() {
  console.log(a);

  var a = 20;

  function a() {
    console.log("Function A");
  }
  console.log(a);
}

test();

console.log(a);
*/

/*
var x = 5; 

function test(){
console.log(x);

let x = 10;

 console.log(x);
}

test();

console.log(x)
*/

/*
var a = 10;

function test() {
  console.log(a);
  var a = 20;
  console.log(a);
  {
    let a = 30;
    console.log(a);
  }
  console.log(a);
}

test();
console.log(a);
*/

/*
var x = 100; 

function test(){
  console.log(x);
  if(true){
    var x = 200;
    let y = 300;
    console.log(x);
    console.log(y);
  }
  console.log(x);
  console.log(y);
}

test();
console.log(x);
*/

/*
let a = 10; 

function demo(){
  var a = 20;
  if(true) {
    let a = 30;
    console.log(a);
  }

  console.log(a);
}

demo()
console.log(a);
*/

/*
foo()

var foo = function (){
   console.log('A')
};

foo();

function foo(){
  console.log("B")
}

foo();

var foo = function (){
  console.log("C")
};

foo();
*/

/*
bar();

function bar() {
  console.log("X");
}

var bar = function () {
  console.log("Y");
};

bar();

function bar() {
  console.log("Z");
}

bar();

var bar = function () {
  console.log("W");
};

bar();
*/

/*
test();

function test() {
    console.log("A");
}

var test = function () {
    console.log("B");
};

test();

function test() {
    console.log("C");
}

var test = function () {
    console.log("D");
};

test();

function test() {
    console.log("E");
}

test();
*/

/*
function greet() {
    console.log("A");
}

var greet = function () {
    console.log("B");
};

function greet() {
    console.log("C");
}

greet();

var greet = function () {
    console.log("D");
};

function greet() {
    console.log("E");
}

greet();

var greet = function () {
    console.log("F");
};

greet();
*/

/*
function show() {
    console.log("A");
}

show();

var show = function () {
    console.log("B");
};

function show() {
    console.log("C");
}

show();

var show = function () {
    console.log("D");
};

show();

function show() {
    console.log("E");
}

var show = function () {
    console.log("F");
};

show();
*/

/*
function calc() {
  console.log("A");
}

var calc = function () {
  console.log("B");
};

calc();

function calc() {
  console.log("C");
}

var calc = function () {
  console.log("D");
};

function calc() {
  console.log("E");
}

calc();

var calc = function () {
  console.log("F");
};

calc();

function calc() {
  console.log("G");
}
calc();
*/

function show() {
  console.log("A");
}

var show = function () {
  console.log("B");
};

show();

function show() {
  console.log("C");
}

show();

var show = function () {
  console.log("D");
};

function show() {
  console.log("E");
}

var show = function () {
  console.log("F");
};

show();

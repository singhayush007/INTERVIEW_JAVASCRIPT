/*
async function getData(){
   console.log("1");

   await new Promise ((resolve)=>{
    setTimeout(resolve, 2000);
   });
   console.log("2");
}

console.log("3");


getData();

console.log("4");

*/

/*
async function getUser(){
  console.log('A');

  const user = await Promise.resolve("Ayush");

  console.log("B");
  return user;
}


console.log("C");

getUser().then((result)=>{
   console.log(result);
});

console.log("D");
*/

/*
async function getUser(){
   return "Ayush";
}


const result = getUser();
console.log(result);

getUser().then((result)=>{
   console.log(result);
})
*/

/*
async function getData(){
   return 100;
}

const a = getData();
const b = await getData();
*/

/*
async function getData(){
   return 200;
}

async function main(){
   const x = await getData();
   const y = getData();

   console.log(x);
   console.log(y);
}

 main();
 */

 /*
async function getData() {
  return 200;
}

async function main() {
  const x = await getData();
  return x + 100;
}

const result = main();
console.log(result);
*/


/*
async function first(){
   return 10;
} 

async function second(){
   const value = await first();
   return value * 2;
}

async function third() {
   const value = await second()
   return value + 5;
}

const result = third();
*/


/*
async function first(){
   return 10;
}

async function second(){
   const value = await first();
   return value*2;
}

const result = await second();

console.log(result);
*/



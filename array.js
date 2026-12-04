/*
et a = [12,34,5,6,7, {} , [] , null , undefined , "Ayush"];
console.log(a.length);
*/


/*

let arr = [10,20,30];

arr.push(40);
arr.pop();
arr.unshift(5);

console.log(arr);
console.log(arr.length);
*/

/*
let arr = [10,20,30,40];
arr.splice(1,2);
console.log(arr);
*/

/*
let arr1 = [10,20,30,40];
let result = arr1.slice(1,3);

console.log(result);
console.log(arr1);
*/


/*
let arr = [10,20,30,40,50]

let result = arr.slice(1,4);
console.log(result);
console.log(arr);
*/

/*
let numbers = [5,10,15,20,25]

let result = numbers.filter(num => num>=2);
console.log(result);
*/

/*
let arr = [10,20,30,40,50];

let result = arr.reduce((acc , curr) =>{
    return acc + curr;
}, 0);

console.log(result);
*/
    


/*
let users = [15,25,35,45];
let result = users.find(num => num > 20);

console.log(result);
*/

/*
let numbers = [2,4,6,8];

let result1 = numbers.some(num => num % 2 !== 0);
let result2 = numbers.every(num => num % 2 === 0);

console.log(result1);
console.log(result2);
*/

/*
let numbers = [2,3,4,5];
console.log(numbers.some(num => num % 2 !== 0))
console.log(numbers.every(num => num %2 !== 0));
*/


let arr = [3,5,7];
console.log(arr.some(arr => arr % 2 !== 0));
console.log(arr.every(arr => arr % 2 !== 0));












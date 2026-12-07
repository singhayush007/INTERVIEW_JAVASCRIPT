/*
let product = {
    name : "Laptop",
    price : 50000
};

product.price = 60000;
product.brand = "Dell";

console.log(product.price);
console.log(product.brand);
*/

/*
let car = {
    brand : "Toyota",
    model : "Camry",
    year : 2024
};

delete car.model;

console.log(car.model);
console.log("model" in car);
*/

/*
let user = {
    name : "Ayush",
    greet: function(){
        console.log('Hello Ayush');
    }
};

user.greet();
*/


/*

const user = {
  name: "Ayush",
  age: 25,
  address: {
    city: "Delhi",
    country: "India",
  },
};


const updateUser = {...user};

updateUser.name = "Rahul";
updateUser.address.city = "Mumbai"


console.log(user.name);
console.log(user.address.city);

console.log(updateUser.name);
console.log(updateUser.address.city);
*/

/*
const obj1 = {
    a: 10,
    b: 20,
}

const obj2 = obj1;

obj2.a = 100;

console.log(obj1.a);
console.log(obj2.a);
*/

/*
const user = {
    name: 'Ayush',
    age: 25,
};


const updateUser = {
    ...user,
    age: 30,
    city: "Delhi"
};


console.log(user),
console.log(updateUser);
*/


const user = {
    name : 'Ayush',
    skills : ['Javascript' , 'React']
};

const updateUser = {...user};

updateUser.skills.push('Node.js')
console.log(user.skills);
console.log(updateUser.skills);
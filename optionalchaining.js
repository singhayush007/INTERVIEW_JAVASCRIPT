/*const user = {
    name : "Ayush",
    address : {
        location : {
            city : "Delhi"
        }
    }
}

console.log(user?.address?.location?.city);
*/


/*
const user = {
    name : "Ayush",
    address: null
};
console.log(user?.name);
console.log(user?.address?.city);
console.log(user?.age);
*/


/*
const response = {
    user:{
        profile:{
            name:"",
            age: 0,
            city: null
        }
    }
}

const name = response?.user?.profile?.name ?? "Guest";
const age = response?.user?.profile?.age ?? 25;
const city = response?.user?.profile?.city ?? "Delhi";

console.log(name);
console.log(age);
console.log(city);
*/




const user = {
    name : "", 
    age: 0, 
    active : false 
};

console.log(user.name || "Guest");
console.log(user.name ?? "Guest");

console.log(user.age || 18);
console.log(user.age ?? 18);

console.log(user.active || true);
console.log(user.active ?? true);


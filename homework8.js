for(let i=2;i<=8;i++){
    console.log(i);
}

for(let i =5;i<=35;i+=4){
    console.log(i);
}

let product =1;
for(let i=3;i<=8;i++){
    product*=i;
}
console.log(product);

const person ={
    firstName:"Elene",
    lastName:"Zasokhashvili",
    age:20,
};
console.log(person.firstName + " " + person.lastName);

const salary =1500;
let bonus =0;
if(salary ===1000){
    bonus = salary*0.2;
}else if (salary >1000 && salary <=2000){
    bonus = salary*0.1;
}else if (salary >2000 && salary <=5000){
    bonus = salary*0.05;
}else if (salary >5000){
    bonus = 0;
}
console.log(bonus);


const fruits =["apple","banana","orange"];
for(let i=0;i<fruits.length;i++){
    console.log(fruits[i]);
}

fruits.unshift("grapes");
fruits.push("pineapple");
console.log(fruits);


let sum =0;
for(let i=1;i<=34;i++){
    sum+=i;
}
console.log(sum);
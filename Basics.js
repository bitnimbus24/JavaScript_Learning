const prompt = require("prompt-sync")();
/* ---------------SECTION A---------------- */

/* 
Q2. What is the difference between == and ===? Give an example. (2 marks)

Q3. What is the difference between undefined and null? (2 marks)

Q4. What is the difference between for...in and for...of? (2 marks)

Q5. What is the difference between break and continue? (2 marks)
*/

/*1.  Datatye of a variable in defined by typeof(variable_name)
let a = "100"; //string 
let b = 100; //number 
let c = true; //boolean   
let d = null; //null 
*/

/*2. == is used as equals to operator where if there is a doffremce in dtatype it goes linenet and check for similarity after conversion 

whereas, === is an operator which cheack for similar similarity and if two datatype arent equal if womt convert 

for eg: code wriiten below 
*/

// let a=10; //this is a number 
// let s="10"; //this is a string 

// console.log(a==s); //true 
// console.log(a===s); //false 

/*3. undefined is a variable type that comes when we dont define a varoable properly whereas  null is what we declare to be null 
*/

// let c ;
// console.log(typeof(a));

// let b = null;
// console.log(typeof(b));

/* 4. 
for...in is used to access over keys of the object
syntax: 

for(for key in object){
    console.log(key )
}

for ...of is used to iterate over keys of iterable obeject 
syntax:

for (for i of array){
    console.log(i)
}
*/

/*5. 
break stops the whole iteration process whereas continue just skips that particular iteration and moves to the next

iteration will not continue after break whereas iteration may continue after continue
*/

//------------SECTION B----------------
//6. 
// let a = "10";
// let b = 5;

// console.log(a + b); //105
// console.log(a - b); //5
// console.log(a * b); //50

//7. 
// let x = 10;

// if (x > 5) {
//     console.log("A");
// } else if (x > 8) {
//     console.log("B");
// } else {
//     console.log("C");
// } 

//CODE WOULD PRINT- 
/*
A
B
*/

//8. 
// for (let i = 1; i <= 5; i++) {
//     if (i === 3) {
//         continue;
//     }
//     console.log(i);
// }

/*
Code Output:
1
2
4
5

*/

//9. 
// let a = Boolean("false");
// let b = Boolean(0);
// let c = Number("25");

// console.log(a);
// console.log(b);
// console.log(c);

/*
false
false
25
*/

//10.
// let i = 1;

// while (i < 5) {
//     console.log(i);
//     i += 2;
// }

/*
Code Output:
1
3
*/

//11. Corrected Code:
// let age = 18;

// if (age === 18) {  //Difference of equality operator 
//     console.log("Eligible");
// }


//12. 
// let i = 1;

// while (i <= 5) {
//     console.log(i);
// }
/*this loop runs infinetly because the value of i is remianing the same and is not chnaging at all. so the condition is always getting satisfied*/

//13. Corrected Code 
// let num = "20";

// if (num === 20) {
//     console.log("Equal");
// } else {
//     console.log("Not equal");
// }
//This code is absolutely correct as it will print not equal. it is accepted by js

//14. Corrected Code 
// for (let i = 1; i <= 5; i--) {
//     console.log(i);
// }

//15. 
const num=Number(prompt("Enter a number: "))
if(num %2==0){
    console.log("Even")
}
else{
    console.log("Odd")
}

//16.
const num1 =Number(prompt("Enter a number: "))
const num2 =Number(prompt("Enter a number: "))
const num3 =Number(prompt("Enter a number: "))

if(num1>num2 && num1>num3){
    console.log(num1)
}else if(num2>num3 && num2>num1){
    console.log(num2)
}else{
    console.log(num3)
}


//17. 
const n= Number(prompt("Enter a number: "))
let sum=0;
for(let i=1;
    i<=n;
    i++
){
    sum+=i;
}

console.log(sum);

//18. 
for(let i=1;i<=30;i++){
    if(i%3==0 || i%5==0){
        if(i%3==0){
            console.log("Fizz")
        }else if(i%5==0){
            console.log("Buzz")
        }
    }else if(i%3==0 && i%5==0){
        console.log("FizzBuzz")
    }else{
        console.log(i)
    }
}

//19.
let e=0
let o=0
let z=0
for(let i=0;i<10;i++){
    let n = Number(prompt("Enter a number: "))
    if(i==0){
        z+=1;
    }else if(i%2==0){
        e+=1;
    }else{
        o+=1;
    }
}
console.log(`even: ${e}`)
console.log(`odd: ${o}`)
console.log(`zero: ${z}`)

//hi this is advika sharma 

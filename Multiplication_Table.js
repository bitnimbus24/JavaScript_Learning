const prompt = require("prompt-sync")();

const n=Number(prompt("Enter a number: "))

console.log(`Printing multiplication table of ${n} using for loops`)
for(let i=1;i<=10;i++){
    console.log(n," * ",i," = ",n*i);
}

console.log(`Printing multiplication table of ${n} using while loops`)
let m=1;
while(m<=10){
    console.log(n," * ",m," = ",n*m);
    m++;
}



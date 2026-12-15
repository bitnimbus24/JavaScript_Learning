
const prompt = require("prompt-sync")();

const n1 = Number(prompt("Enter marks of subject 1: "));
const n2 = Number(prompt("Enter marks of subject 2: "));
const n3 = Number(prompt("Enter marks of subject 3: "));
const n4 = Number(prompt("Enter marks of subject 4: "));
const n5 = Number(prompt("Enter marks of subject 5: "));

const tm = n1 + n2 + n3 + n4 + n5;

console.log(`Total Marks awarded: ${tm}`);

const tt = Number(prompt("Enter total marks possible: "));

if (tt <= 0) {
    console.log("Invalid total marks!");
} else {
    const percent = (tm / tt) * 100;

    console.log(`Percentage is: ${percent}%`);

    if (n1 < 33 || n2 < 33 || n3 < 33 || n4 < 33 || n5 < 33) {
        console.log("Grade: Fail");
    }
    else if (percent >= 90) {
        console.log("Grade: A+");
    }
    else if (percent >= 80) {
        console.log("Grade: A");
    }
    else if (percent >= 70) {
        console.log("Grade: B");
    }
    else if (percent >= 60) {
        console.log("Grade: C");
    }
    else if (percent >= 40) {
        console.log("Grade: D");
    }
    else {
        console.log("Grade: Fail");
    }
}

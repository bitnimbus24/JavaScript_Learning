
const prompt = require("prompt-sync")();

// 1. Sum of Array
function sumArray(arr) {
    let sum = 0;

    for (let i of arr) {
        sum += i;
    }

    return sum;
}

// 2. Maximum Element
function maxElement(arr) {
    let max = arr[0];

    for (let i of arr) {
        if (i > max) {
            max = i;
        }
    }

    return max;
}

// 3. Reverse Array (without reverse())
function reverseArray(arr) {
    let reversed = [];

    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }

    return reversed;
}

// Taking Input
let arr = [];

let n = Number(prompt("Enter the number of elements: "));

if (!Number.isInteger(n) || n <= 0) {
    console.log("Enter a valid positive number!");
}
else {
    for (let x = 0; x < n; x++) {
        let ele = Number(prompt(`Enter element ${x + 1}: `));

        if (Number.isNaN(ele)) {
            console.log("Invalid element! Enter a number.");
            process.exit();
        }

        arr.push(ele);
    }

    // Menu
    console.log("\nChoose from the options below:");
    console.log("1. Sum of array elements");
    console.log("2. Maximum element");
    console.log("3. Reverse the array");

    let o = Number(prompt("Enter your option: "));

    if (o === 1) {
        console.log("Sum of array:", sumArray(arr));
    }
    else if (o === 2) {
        console.log("Maximum element:", maxElement(arr));
    }
    else if (o === 3) {
        console.log("Reversed array:", reverseArray(arr));
    }
    else {
        console.log("Enter a valid option!");
    }
}

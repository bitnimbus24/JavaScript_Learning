
const prompt = require("prompt-sync")();

const OFFSET = 273.15;

// Conversion Functions

function celsiusToFahrenheit(n) {
    return (n * 9 / 5) + 32;
}

function fahrenheitToCelsius(n) {
    return (n - 32) * 5 / 9;
}

function celsiusToKelvin(n) {
    return n + OFFSET;
}

function kelvinToCelsius(n) {
    return n - OFFSET;
}

// Main Function

function convertTemperature() {

    const n = Number(prompt("Enter the Temperature: "));
    const o = prompt("Enter Original Unit (C/K/F): ").toUpperCase();
    const t = prompt("Enter Target Unit (C/K/F): ").toUpperCase();

    // Validate temperature input
    if (Number.isNaN(n)) {
        console.log("Invalid temperature!");
        return;
    }

    // Validate original unit
    if (o !== "C" && o !== "K" && o !== "F") {
        console.log("Enter a valid original SI unit!");
        return;
    }

    // Validate target unit
    if (t !== "C" && t !== "K" && t !== "F") {
        console.log("Enter a valid target SI unit!");
        return;
    }

    // Prevent temperatures below absolute zero
    if (
        (o === "K" && n < 0) ||
        (o === "C" && n < -273.15) ||
        (o === "F" && n < -459.67)
    ) {
        console.log("Temperature cannot be below absolute zero!");
        return;
    }

    let result;

    // Conversion Logic

    if (o === t) {
        result = n;
    }
    else if (o === "C" && t === "F") {
        result = celsiusToFahrenheit(n);
    }
    else if (o === "F" && t === "C") {
        result = fahrenheitToCelsius(n);
    }
    else if (o === "C" && t === "K") {
        result = celsiusToKelvin(n);
    }
    else if (o === "K" && t === "C") {
        result = kelvinToCelsius(n);
    }
    else if (o === "F" && t === "K") {
        result = celsiusToKelvin(fahrenheitToCelsius(n));
    }
    else if (o === "K" && t === "F") {
        result = celsiusToFahrenheit(kelvinToCelsius(n));
    }

    console.log("Converted Temperature:", result.toFixed(2), t);
    console.log("Temperature Converted Successfully!");
}

// Function Call

convertTemperature();

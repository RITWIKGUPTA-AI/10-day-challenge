
/*
====================================
JAVASCRIPT REVISION - DAY 1
Topic: JavaScript Fundamentals
====================================
*/

// Task 1 - Hello

const name = "Ritwik";
const city = "Agra";
let age = 19;

console.log("TASK 1");

console.log(name);
console.log(city);
console.log(age);


// Task 2 - Introduction

console.log("\nTASK 2");

console.log(`Hi, I am ${name}. I am ${age} years old and I live in ${city}.`);


// Task 3 - Rectangle

console.log("\nTASK 3");

const width = 8;
const height = 5;

const area = width * height;
const perimeter = 2 * (width + height);

console.log("Area:", area);
console.log("Perimeter:", perimeter);


// Task 4 - Celsius to Fahrenheit

console.log("\nTASK 4");

const celsius = 37;

const fahrenheit = (celsius * 9 / 5) + 32;

console.log(`${celsius}°C = ${fahrenheit}°F`);


// Task 5 - typeof

console.log("\nTASK 5");

const myString = "JavaScript";
const myNumber = 100;
const myBoolean = true;

let myUndefined;
const myNull = null;

console.log(typeof myString);
console.log(typeof myNumber);
console.log(typeof myBoolean);
console.log(typeof myUndefined);
console.log(typeof myNull);


// Task 6 - Predict, then run

console.log("\nTASK 6");

console.log("5" + 2);
console.log("5" - 2);
console.log("5" * "2");
console.log(Number("abc"));
console.log(true + 1);


// Task 7 - Swap

console.log("\nTASK 7");

let a = 10;
let b = 20;

let temp = a;

a = b;
b = temp;

console.log("a =", a);
console.log("b =", b);


// Task 8 - Remainder and digits

console.log("\nTASK 8");

let num = 4567;

const lastDigit = num % 10;
const withoutLastDigit = Math.floor(num / 10);

console.log("Last digit:", lastDigit);
console.log("Without last digit:", withoutLastDigit);

console.log("Remainder of 7 / 2:", 7 % 2);
console.log("Remainder of 10 / 2:", 10 % 2);


// Task 9 - Bonus: Split the bill

console.log("\nTASK 9");

const totalBill = 1250;
const friends = 4;

const eachPays = totalBill / friends;

console.log("Each pays:", eachPays.toFixed(2));

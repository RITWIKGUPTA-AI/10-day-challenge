// Task 1 – Count up and count down
// Task 1 - Count up

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Task 1 - Count down

let j = 10;

while (j >= 1) {
    console.log(j);
    j--;
}
// Task 2 - Method 1

for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}
// Task 2 - Method 2

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
// Task 3 - Sum

let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum = sum + i;
}

console.log("Sum:", sum);
// Task 4 - Multiplication table

let num = 7;

for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
}
// Task 5 - Factorial

let num = 5;
let factorial = 1;

for (let i = 1; i <= num; i++) {
    factorial = factorial * i;
}

console.log(`${num}! = ${factorial}`);
// Task 6 - Sum of digits

let num = 4567;
let sum = 0;

while (num > 0) {
    let digit = num % 10;

    sum = sum + digit;

    num = Math.floor(num / 10);
}

console.log("Sum of digits:", sum);
// Task 7 - FizzBuzz

for (let i = 1; i <= 15; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }

    else if (i % 3 === 0) {
        console.log("Fizz");
    }

    else if (i % 5 === 0) {
        console.log("Buzz");
    }

    else {
        console.log(i);
    }
}
// Task 8 - Star triangle

for (let i = 1; i <= 5; i++) {

    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern = pattern + "*";
    }

    console.log(pattern);
}// Bonus A - continue and break

for (let i = 1; i <= 10; i++) {

    if (i === 5) {
        continue;
    }

    if (i === 9) {
        break;
    }

    console.log(i);
}
// Bonus B - Count vowels

const str = "javascript is fun";

let count = 0;

for (let i = 0; i < str.length; i++) {

    let ch = str[i];

    if (
        ch === "a" ||
        ch === "e" ||
        ch === "i" ||
        ch === "o" ||
        ch === "u"
    ) {
        count++;
    }
}

console.log("Vowels:", count);
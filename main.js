let marks = 85;

if (marks >= 90 && marks <= 100) {
    console.log("Grade: A+");
} else if (marks >= 80) {
    console.log("Grade: A");
} else if (marks >= 70) {
    console.log("Grade: B");
} else if (marks >= 60) {
    console.log("Grade: C");
} else if (marks >= 50) {
    console.log("Grade: D");
} else {
    console.log("Fail");
}

let number = 7;

if (number % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}



 number = 5;

for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}



let n = 5;
let sum = 0;

for (let i = 1; i <= n; i++) {
    sum = sum + i;
}




let num1 = 10;
let num2 = 25;
let num3 = 15;

if (num1 >= num2 && num1 >= num3) {
    console.log("Largest Number = " + num1);
} else if (num2 >= num1 && num2 >= num3) {
    console.log("Largest Number = " + num2);
} else {
    console.log("Largest Number = " + num3);
}

console.log("Sum = " + sum);

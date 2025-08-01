// By using Loops
let a = prompt("Enter a number to find its factorial:");
a = parseInt(a);
let fact = 1;

for (let i = 1; i <= a; i++) {
    fact = fact * i;
}

console.log(`Factorial of ${a} is ${fact}`);
alert(`Factorial of ${a} is ${fact}`);

//By using reduce
let arr = [1, 2, 3, 4, 5, 6];

const red = (a, b) => {
    return a * b
}

console.log(arr.reduce(red))
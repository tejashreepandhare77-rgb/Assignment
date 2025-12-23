 //Q1.. Write js code to display from 1 to 100 but just even numbers. 

for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}






// Q2.Write a function to calculate which can add, subtract, multiply and divide two numbers. Use switch inside function.


function calculate(num1, num2, operator) {
  switch (operator) {
    case "+":
      console.log("Addition:", num1 + num2);
      break;

    case "-":
      console.log("Subtraction:", num1 - num2);
      break;

    case "*":
      console.log("Multiplication:", num1 * num2);
      break;

    case "/":
      if (num2 === 0) {
        console.log("Error: Division by zero is not allowed");
      } else {
        console.log("Division:", num1 / num2);
      }
      break;

    default:
      console.log("Invalid operator");
  }
}

// Function calls
calculate(10, 5, "+");
calculate(10, 5, "-");
calculate(10, 5, "*");
calculate(10, 5, "/");






//Q3..You need to write a function findTax() that takes a number type variable as an argument which is the salary of a person. You need to calculate the tax amount on his salary by using the Js switch control flow. The tax rates are given below. if 500000 >= salary > 0 then 0% tax on the entire salary. If 1000000 >= salary > 500000 then 10% tax on the entire salary. If 1500000 >= salary > 1000000 then 20% tax on the entire salary. If the salary > 1500000 then 30% tax on the entire salary.

function findTax(salary) {
  let tax = 0;

  switch (true) {
    case salary > 0 && salary <= 500000:
      tax = 0;
      break;

    case salary > 500000 && salary <= 1000000:
      tax = salary * 0.10;
      break;

    case salary > 1000000 && salary <= 1500000:
      tax = salary * 0.20;
      break;

    case salary > 1500000:
      tax = salary * 0.30;
      break;

    default:
      console.log("Invalid salary");
      return;
  }

  console.log(`Salary: ₹${salary}, Tax: ₹${tax}`);
}

// Example usage
findTax(400000);   // Salary: 400000, Tax: 0
findTax(750000);   // Salary: 750000, Tax: 75000
findTax(1200000);  // Salary: 1200000, Tax: 240000
findTax(2000000);  // Salary: 2000000, Tax: 600000




//Q4.Write a function to perform this. You are given two numbers n1 and n2. You need to find the sum of the products of their corresponding digits. So, for a number n1= 6 and n2 = 34, you'll do (6*4)+(0*3) = 24.

function sumOfProducts(n1, n2) {
  // Convert numbers to strings and reverse them to align least significant digits
  let str1 = n1.toString().split("").reverse();
  let str2 = n2.toString().split("").reverse();

  // Find the maximum length to iterate
  let maxLength = Math.max(str1.length, str2.length);
  let sum = 0;

  for (let i = 0; i < maxLength; i++) {
    // Get digit or 0 if index does not exist
    let digit1 = i < str1.length ? parseInt(str1[i]) : 0;
    let digit2 = i < str2.length ? parseInt(str2[i]) : 0;

    sum += digit1 * digit2;
  }

  return sum;
}

// Example usage
console.log(sumOfProducts(6, 34));   // Output: 24
console.log(sumOfProducts(123, 45)); // (3*5)+(2*4)+(1*0)=15+8+0=23
console.log(sumOfProducts(56, 789)); // (6*9)+(5*8)+(0*7)=54+40+0=94

 //Write a JavaScript function that declares a variable using let, const, and var. What is the difference in scope for each?

function scopeExample() {
  if (true) {
    var x = "I am var";
    let y = "I am let";
    const z = "I am const";
    console.log(x);
    console.log(y);
    console.log(z);
  }
  console.log(x);
}
scopeExample();






//Create an array called fruits that contains five different fruit names. Write a function that returns the second fruit in the array.
/*
let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
// Function to return the second fruit
function getSecondFruit() {
  return fruits[1]; // index 1 = second element
}
console.log(getSecondFruit());
*/




//Write a function that takes an array as an argument, adds a new element to the end of the array using push(), and then removes the last element using pop(). Return the modified array.
/*
function modifyArray(arr) {
  arr.push("New Element"); // add element to the end
  arr.pop();              // remove the last element
  return arr;
}
let numbers = [1, 2, 3, 4];
console.log(modifyArray(numbers));
*/




//Create an array of numbers and write a function that uses the map() method to return a new array containing each number squared.
/*
const numbers = [1, 2, 3, 4, 5];
// Function to square each number using map()
function squareNumbers(arr) {
    return arr.map(num => num * num);
}
const squaredArray = squareNumbers(numbers);
console.log(squaredArray);
*/




//Write a function that filters out all even numbers from an array of numbers using the filter() method. Return the new array of odd numbers
/*
function getOddNumbers(arr) {
  return arr.filter(num => num % 2 !== 0);
}
let numbers = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(getOddNumbers(numbers));
*/





//Create an object called person with properties for name, age, and occupation. Write a function that logs a greeting message using these properties.
/*
let person = {
  name: "Tejashree",
  age: 22,
  occupation: "Student"
};
function greetPerson(personObj) {
  console.log(
    "Hello, my name is " +
    personObj.name +
    ". I am " +
    personObj.age +
    " years old and I work as a " +
    personObj.occupation +
    "."
  );
}
greetPerson(person);
*/





//Write a function that takes an object with properties width and height and returns the area of a rectangle (width * height).
/*
function calculateArea(rectangle) {
  return rectangle.width * rectangle.height;
}
let rect = {
  width: 10,
  height: 5
};
console.log(calculateArea(rect));
*/





//Given an object with various properties, write a function that returns an array of the object’s keys using Object.keys().
/*
function getObjectKeys(obj) {
  return Object.keys(obj);
}
let car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022,
  color: "White"
};
console.log(getObjectKeys(car));
*/





//Write a function that takes two objects as arguments and merges them into one object using Object.assign(). Return the new object.
/*
function mergeObjects(obj1, obj2) {
  return Object.assign({}, obj1, obj2);
}
let objA = {
  name: "Alice",
  age: 25
};
let objB = {
  occupation: "Engineer",
  city: "Mumbai"
};
console.log(mergeObjects(objA, objB));
*/






//Create an array of numbers and write a function that uses the reduce() method to calculate the sum of all the numbers in the array.
/*
let numbers = [1, 2, 3, 4, 5];
function sumArray(arr) {
  return arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}
console.log(sumArray(numbers));
*/
//0 + 1 = 1 ,1 + 2 = 3, 3 + 3 = 6, 6 + 4 = 10, 10 + 5 = 15
// Write a JavaScript function that declares a variable using let, const, and var. What is the difference in scope for each?

function variableScope(){
    //Using var
    var X = 10;
    //using let
    let y = 20;
    //using const
    const Z = 30;
    console.log("Inside the function:");
    console.log("Var x:" + X)
    console.log("Let y:" + y)
    console.log("Const Z:" + Z)
}
variableScope();
//Difference
// The scope of var is function scope, which means it is accessible within the function it is declared in.
// The scope of let and const is block scope, which means they are only accessible within the block they are declared in (e.g., inside a loop or an if statement).


console.log("Q2")
// Write a function that takes an array as an argument, adds a new element to the end of the array using push(), and then removes the last element using pop(). Return the modified array.
function modifyArray(arr){
    arr.push("new element");
    arr.pop();
    return arr;
}
let myArray = [1,2,3,4,5];
console.log(modifyArray(myArray));

console.log("Q3")
// Create an array of numbers and write a function that uses the map() method to return a new array containing each number squared.
function squareNumbers(numbers) {
    return numbers.map(num => num * num);
}
let numbers = [1, 2, 3, 4, 5];
console.log(squareNumbers(numbers));

console.log("Q4")
// Write a function that filters out all even numbers from an array of numbers using the filter() method. Return the new array of odd numbers
function filterEvenNumbers(numbers) {
    return numbers.filter(num => num % 2 !== 0);
}
let numberArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(filterEvenNumbers(numberArray));

console.log("Q5")
// Create an object called person with properties for name, age, and occupation. Write a function that logs a greeting message using these properties.
const person = {
    name: "Shubham Pandey",
    age: 20,
    occupation: "Engineer"
};
function greetPerson(personObj) {
    console.log(`Hello, my name is ${personObj.name}, I am ${personObj.age} years old, and I work as a ${personObj.occupation}.`);
}
greetPerson(person);

console.log("Q6")
// Write a function that takes an object with properties width and height and returns the area of a rectangle (width * height).
const area = {
    width: 5,
    height: 10
};
function calculateArea(areaObj){
    return areaObj.width * areaObj.height;
}
console.log(calculateArea(area));

console.log("Q7")
// Given an object with various properties, write a function that returns an array of the object’s keys using Object.keys().
const obj = {
    name: "Shubham",
    age: 20,
    occupation: "Engineer"
};
function getObjectKeys(obj) {
    return Object.keys(obj);
}
console.log(getObjectKeys(obj));


console.log("Q8")
// Write a function that takes two objects as arguments and merges them into one object using Object.assign(). Return the new object.
function mergeObjects(obj1, obj2) {
    return Object.assign({}, obj1, obj2);
}
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
console.log(mergeObjects(obj1, obj2));

console.log("Q9")
// Create an array of numbers and write a function that uses the reduce() method to calculate the sum of all the numbers in the array.
function sumArray(numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
}
let numbersArray = [1, 2, 3, 4, 5];
console.log(sumArray(numbersArray));
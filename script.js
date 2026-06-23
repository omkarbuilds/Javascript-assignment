// Variables and operators
let number1 = 10;
let number2 = 20;

let sum = number1 + number2;
let product = number1 * number2;
console.log("The sume is: " + sum);
console.log("The product is:"+ product);




// if-else 
let number = -5;

if (number > 0) {
    console.log(number + " is a positive number.");
} else if (number < 0) {
    console.log(number + " is a negative number.");
} else {
    console.log("The number is zero.");
}





// Loops
console.log("Multiplication Table of 5:");
for (let i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}




// Functions 
function calculateArea(length, width) {
    return length * width;
}

// Calling the function with arguments
let area = calculateArea(5, 8);
console.log("The area of the rectangle is: " + area);


// Arrays
// Creating an array of programming languages
let languages = ["JavaScript", "Python", "Java", "C++"];

console.log("First language in the list: " + languages[0]);
console.log("Total number of languages: " + languages.length);

// Looping through the array
console.log("All languages:");
languages.forEach(function(lang) {
    console.log(lang);
});


//Objects
//Creating a student object
let student = {
    firstName: "John",
    lastName: "Doe",
    age: 20,
    grade: "A"
};

console.log("Student Name: " + student.firstName + " " + student.lastName);
console.log("Student Grade: " + student.grade);


//Polymorphism
class Animal {
    makeSound() {
        console.log("Some generic animal sound");
    }
}

class Dog extends Animal {
    // Overriding the parent method
    makeSound() {
        console.log("The dog barks: Woof! Woof!");
    }
}

class Cat extends Animal {
    // Overriding the parent method
    makeSound() {
        console.log("The cat meows: Meow!");
    }
}

// Testing Polymorphism
const myDog = new Dog();
const myCat = new Cat();

myDog.makeSound(); // Output: The dog barks: Woof! Woof!
myCat.makeSound(); // Output: The cat meows: Meow!



//Strings
function reverseString(text) {
    // Splits the string into characters, reverses them, and joins them back
    return text.split("").reverse().join("");
}

// Testing the function
let originalText = "DEVELOPER";
let reversedText = reverseString(originalText);

console.log("Original: " + originalText);
console.log("Reversed: " + reversedText); 


// Creates a new Date object with current system time
let currentDateTime = new Date();

console.log("Full Date and Time: " + currentDateTime);
console.log("Formatted Date: " + currentDateTime.toLocaleDateString());
console.log("Formatted Time: " + currentDateTime.toLocaleTimeString());


//Exception Handling 

try {
    let result = 10 / 0;
    console.log(result);

    // Error generate karatoy
    console.log(x);
}
catch(error) {
    console.log("Error Occurred: " + error.message);
}
finally {
    console.log("This block always executes.");
}


function changeText() {
    document.getElementById("heading").innerHTML = 
    "Welcome to Javascript DOM!";
    
}
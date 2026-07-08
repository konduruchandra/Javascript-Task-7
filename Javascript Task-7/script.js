//Task 1: Employee Salary Dashboard

let employees = [
{ id : 1, name: "Chandu", salary: 45000 },
{ id : 2, name: "surya", salary: 40000 },
{ id : 3, name: "hema", salary: 75000 },
{ id : 4, name: "venkat", salary: 90000 },
{ id : 5, name: "vijay", salary: 142000 },
{ id : 6, name: "sanju", salary: 511000 }
];

//1.Display names using map()
let employeeNames = employees.map(emp => emp.name);
console.log("Employee Names");
console.log(employeeNames);

// 2. Show employees with salary greater than ₹50,000 using filter()

let highSalaryEmployee = employees.filter(emp => emp.salary > 50000);
console.log("Employee salary > 50000:");
console.log(highSalaryEmployee);

//3. Find the first employee whose salary is above ₹1,00,000 using find()
let highestPaidSalary = employees.find(emp => emp.salary > 100000);
console.log("First employee with salary > 100000:");
console.log(highestPaidSalary);


// 4. Calculate the total salary expense using reduce()
let totalSalary = employees.reduce((sum, emp) => {
    return sum + emp.salary;
}, 0);

console.log("Total Salary:");
console.log(totalSalary);


//Task 2: E-Commerce Cart Management

let electronics = ["Laptop", "Mobile"];
let groceries = ["Rice", "Milk"];

// 1. Merge two product arrays using the spread operator

let shoppingCart = [...electronics,...groceries];

console.log("Merged Shopping Cart");
console.log(shoppingCart);

// 2. Add a new product while keeping the original array unchanged
let updatedCart = [...shoppingCart, "Headphones"];

console.log("\nOriginal Shopping Cart:");
console.log(shoppingCart);

console.log("\nUpdated Shopping Cart:");
console.log(updatedCart);

//3. Function using the Rest Operator
function checkout(...products){
    console.log("Products Purchased");
    console.log(products);

    console.log("Total Products:", products.length);
}

checkout("Laptop", "Mobile", "Rice", "Milk", "Headphones");



//Task 3: Student Report Card

let student = {
    name : "Chandu",
    department : "ASE",
    marks : [85, 90, 76, 88, 95]
};

// 1. Object Destructuring
let {name, department, marks } = student;

// 2. Array Destructuring
let [subject1, subject2, subject3] = marks;

// Calculate Total Marks
let totalMarks = marks.reduce((total, mark) => total + mark, 0);

// Calculate Average Marks
let averageMarks = totalMarks / marks.length;

console.log("Student Name :", name);
console.log("Department   :", department);

console.log("\nFirst Three Subject Marks:");
console.log("Subject 1 :", subject1);
console.log("Subject 2 :", subject2);
console.log("Subject 3 :", subject3);

console.log("\nTotal Marks :", totalMarks);
console.log("Average Marks :", averageMarks);


//Task 4: Product Search System
let product = "Vivo y75 5g";

//Remove extra spaces using trim().
let search = "  vivo   ";
search = search.trim();

//Convert search text to lowercase.
search = search.toLowerCase();

// Convert product name to lowercase for comparison
let productLower = product.toLowerCase();

//Check whether the product contains the search keyword using includes().

if(productLower.includes(search)){
    console.log("Product Found!!");

    //Highlight the searched word
    let highlightedProduct = product.replace("Vivo", "**VIVO**");

    console.log("Higlighted Product:");
    console.log(highlightedProduct);
}else{
    console.log("Product Not Found");
}


//Task 5: Movie Collection Manager

// Movie List
let movies = ["Pushpa 2", "RRR", "KGF 2", "Leo"];

console.log("Original Movies:");
console.log(movies);

// 1. Add new movies using push()
movies.push("Salaar", "Kalki 2898 AD");

console.log("\nAfter push():");
console.log(movies);

// 2. Remove the last movie using pop()
movies.pop();

console.log("\nAfter pop():");
console.log(movies);

// 3. Remove the first movie using shift()
movies.shift();

console.log("\nAfter shift():");
console.log(movies);

// 4. Add a featured movie at the beginning using unshift()
movies.unshift("Bahubali 2");

console.log("\nAfter unshift():");
console.log(movies);

// 5. Replace one movie using splice()
movies.splice(2, 1, "Jawan");

console.log("\nAfter splice():");
console.log(movies);

// Movie Ratings
let ratings = [8.5, 9.2, 7.8, 8.9, 9.5];

// 6. Sort movie ratings in descending order
ratings.sort((a, b) => b - a);

console.log("\nRatings (Descending):");
console.log(ratings);

// 7. Check whether a movie exists using includes()
let movieName = "Leo";

if (movies.includes(movieName)) {
    console.log(`\n${movieName} is available.`);
} else {
    console.log(`\n${movieName} is not available.`);
}



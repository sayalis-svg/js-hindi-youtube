// What is an Object?
// A JavaScript Object is a collection of data stored in key-value pairs.

// Simple meaning:

// An object stores information about one particular thing in an organized structure.

// For example, imagine a student:
// - Name: Sayali
// - Age: 24
// - City: Pune
// - Skill: JavaScript
// We can store all this information inside one object.

// let student = {
//     name: "Sayali",
//     age: 24,
//     city: "Pune",
//     skill: "JavaScript"
// };
// Important terminology:
// - Key: The name of a property.
// - Value: The data stored in that property.
// - Property: A key-value pair inside an object.

// let customer ={
//     id:101,
//     name: "sayali",
//     email:"sayalib26@gmail.com",
//     city:"Pune",
//     isActive:true
// };
// console.log(customer.name)//sayali
// console.log(customer.email)//sayalib26@gmail.com

// let product = {
//     name: "Laptop",
//     price: 50000,
//     stock: 5
// };
// console.log(product.name); //Laptop
// console.log(product.price);//50000

// let product ={
//     id  : 101,
//     name: "Laptop",
//     price: 500000,
//     category: "Electronics",
//     available: true
// }
// console.log(product.name)//This is called Dot Notation.
// console.log(product.price)
// console.log(product.available)

// 2. Important concept: Dot notation
// product.name
// product.price
// product.available

// syntax:objectName.propertyName

// Lesson 2: Bracket Notation
// 1. Concept + Syntax
// JavaScript provides two ways to access object properties:
// 1. Dot Notation
// 2. Bracket Notation
// Bracket notation uses square brackets [] to access a property.

// Syntax:
// objectName["propertyName"]

// let employee ={
//     name:"sayali",
//     age:25,
//     city:"pune"
// };
// console.log(employee["name"])//sayali
// console.log(employee["city"])//pune

//2. Real-world developer scenario
// Imagine your application receives a property name dynamically from an API or user selection.

// let employee = {
//     name:"sayali",
//     age:25,
//     city:"Pune"
// };
// let selectedField = "city";
// console.log(employee[selectedField]);//Pune

// let product = {
//     name: "Laptop",
//     price: 50000
// };

// let key = "price";

// console.log(product[key]);
// Execution flow
// Step 1: Create product object.
// name = Laptop, price = 50000
// Step 2: Create variable.
// key = "price"
// Step 3: Evaluate.
// product[key] → product["price"]
// Step 4: Return value.
// 50000

// let student = {
//     name: "Sayali",
//     age: 24,
//     city: "Pune",
//     skill: "JavaScript"
// };
// let property = "skill";
// console.log(student["name"])//sayali
// console.log(student["city"])//Pune
// console.log(student[property])//JavaScript
// console.log(student.property)//undefined

// Remember this important difference
// Code	                Meaning
// user.key	            Access property named key
// user[key]	        Access property using variable value
// "user[""name""]"	    Access property named name

// Other useful ways to print objects

// Adding, Updating and Deleting Object Properties

// let employee ={
//     name:"sayali",
//     age:"24"
// }
// console.log(employee)
// //A. Add a property
// employee.city ="Pune";
// console.log(employee)
// //B. Update a property
// employee.name ="Sayu"

// // C. Delete a property
// delete employee.name;

// Operation	Syntax
// Add	object.newProperty = value
// Update	object.existingProperty = newValue
// Delete	delete object.property

// let employee = {
//     id: 101,
//     name: "Rahul",
//     salary: 25000,
//     city: "Pune"
// };
// employee.department = "Development"
// employee.salary = 35000
// employee.city = "Mumbai"
// delete employee.id
// console.log(employee)
//{
//   name: 'Rahul',
//   salary: 35000,
//   city: 'Mumbai',
//   department: 'Development'
//}

//************* */
// let user = {
//     name: "Sayali",
//     age: 24,
//     city: "Pune"
// };

// delete user.age;

// user.city = "Mumbai";
// user.skill = "JavaScript";

// console.log(user);

// What does the delete operator return when it successfully deletes an object property?
// let employee = {
//     name: "sayali",
//     age: 24
// };

// let result = delete employee.age;

// console.log(result);//true
// console.log(employee);//{ name: 'sayali' }

// let product = {
//     name: "Laptop",
//     price: 50000
// };

// product.price = 45000;
// product.stock = 10;

// console.log(product.price);
// console.log(product.stock);

// let employee = {
//     name: "Rahul",
//     salary: 30000,
//     city: "Pune"
// };

// delete employee.salary;
// employee.city = "Mumbai";

// console.log("salary" in employee);//false
// console.log("city" in employee);//true
//Interview tip: The in operator checks whether a property exists in an object, including properties inherited from its prototype.

//**Topic 5: Other Useful Ways to Print Objects */
// Lesson 5.1 – console.log() vs console.table()
// 1. Concept + Syntax
// JavaScript provides different console methods to display and inspect object data.
// A. console.log()
// Used to print an object or any other value in the console.

// let product = {
//     id: 101,
//     name: "Laptop",
//     price: 50000,
//     category: "Electronics",
//     available: true
// };

// console.log(product);
// Output {
//   id: 101,
//   name: 'Laptop',
//   price: 50000,
//   category: 'Electronics',
//   available: true
// }

// console.table(product) //output
// ┌───────────┬───────────────┐
// │ (index)   │ Values        │
// ├───────────┼───────────────┤
// │ id        │ 101           │
// │ name      │ 'Laptop'      │
// │ price     │ 50000         │
// │ category  │ 'Electronics' │
// │ available │ true          │
// └───────────┴───────────────┘
// B. console.table()
// Used to display object data in a table format.
// console.table(product);

// let product ={
//     name: "laptop",
//     price: 50000
// };
// console.table(product)
// ┌─────────┬──────────┐
// │ (index) │ Values   │
// ├─────────┼──────────┤
// │ name    │ 'laptop' │
// │ price   │ 50000    │
// └─────────┴──────────┘

// let employee = {
//     id: 101,
//     name: "Rahul",
//     department: "Development",
//     salary: 35000,
//     city: "Pune"
// };

// console.log(employee)
// console.table(employee)
// {
//   id: 101,
//   name: 'Rahul',
//   department: 'Development',
//   salary: 35000,
//   city: 'Pune'
// }
// ┌────────────┬───────────────┐
// │ (index)    │ Values        │
// ├────────────┼───────────────┤
// │ id         │ 101           │
// │ name       │ 'Rahul'       │
// │ department │ 'Development' │
// │ salary     │ 35000         │
// │ city       │ 'Pune'        │
// └────────────┴───────────────┘

// let employees =[
//     {name:"sayali", salary:300500},
//     {name:"priya", salary:2308},
//     {name:"amiy", salary:28000}
// ];
// console.log(employees)
// console.table(employees)
// console.log(employees[0])
// [
//   { name: 'sayali', salary: 300500 },
//   { name: 'priya', salary: 2308 },
//   { name: 'amiy', salary: 28000 }
// ]
// ┌─────────┬──────────┬────────┐
// │ (index) │ name     │ salary │
// ├─────────┼──────────┼────────┤
// │ 0       │ 'sayali' │ 300500 │
// │ 1       │ 'priya'  │ 2308   │
// │ 2       │ 'amiy'   │ 28000  │
// └─────────┴──────────┴────────┘
// { name: 'sayali', salary: 300500 }


// Output explanation
// Statement	                    What it displays
// console.log(employees)	        Complete array
// console.table(employees)	    All employees in table format
// console.log(employees[0])	    First employee object

//******************* JSON.stringify()*****************************
// Lesson 5.2
// 1. Concept + Syntax
// JSON.stringify() converts a JavaScript object into a JSON string.

// Simple meaning:

// It converts object data into a string format.
// Example
// let employee ={
//     name:"Sayali",
//     age:24,
//     city:"Seoul Korea"
// }
// let result = JSON.stringify(employee)
// console.log(result)//{"name":"Sayali","age":24,"city":"Seoul Korea"}
// console.log(typeof result)//String

// Real-world developer scenario
// Imagine you are developing a login application.

// You need to send user information to a backend API.

// let user={
//     name:"Sayali",
//     email:"sayalib26@gmail.com"
// }
// let jsondata = JSON.stringify(user);
// console.log(jsondata)//{"name":"Sayali","email":"sayalib26@gmail.com"}

//let product = {
//     id: 101,
//     name: "Laptop",
//     price: 50000,
//     available: true
// };


// Your tasks:
// 1. Print the original object.
// 2. Convert the object using JSON.stringify().
// 3. Print the converted data.
// 4. Print the type of converted data using typeof.

// console.log(product)
// let jsondata = JSON.stringify(product);
// console.log(jsondata)
// console.log(typeof jsondata)

//**********5.3 – JSON.stringify() with indentation
// 1. Concept + Syntax
// Previously, we used:
// JSON.stringify(product);


// This converts an object into a JSON string, but the output is displayed on one line.

// JavaScript also allows us to format the JSON string using indentation.

// JSON.stringify(object, null, 2);
// Parameter	Meaning
// object	Object to convert
// null	No custom replacer function
// 2	Two spaces for indentation

// let product = {
//     id: 101,
//     name: "Laptop",
//     price: 50000,
//     available: true
// };

// console.log(JSON.stringify(product,null,2));
// {
//   "id": 101,
//   "name": "Laptop",
//   "price": 50000,
//   "available": true
// }
// Developer Tips: Use JSON.stringify(data, null, 2) when you want readable JSON while debugging API requests and responses.

// let customer = {
//     id: 201,
//     name: "Sayali",
//     city: "Pune",
//     orders: 5,
//     active: true
// };
// Complete these four tasks:
// 1. Print the original object using console.log().
// 2. Convert it using JSON.stringify().
// 3. Print formatted JSON using JSON.stringify(customer, null, 2).
// 4. Check the type of formatted JSON using typeof.

// console.log(customer)
// let jsondata = JSON.stringify(customer)
// console.log(jsondata)
// console.log(JSON.stringify(customer,null,2))

//******Topic 6: Nested Objects***************
// Imagine an e-commerce application where a customer has personal details and an address.
// let customer ={
//     id:"101",
//     name:"sayali",
//     email:"sayali@gmail.com",
//     address:{
//         city:"pune",
//         state:"maharastra",
//         pincode:411038
//     }

// }

// console.log(customer.name);
// console.log(customer.address.city);
// console.log(customer.address.state);
// console.log(customer.address.pincode);

// let employee = {
//     id: 201,
//     name: "Rahul",

//     department: {
//         name: "Development",
//         team: "Frontend",
//         location: "Pune"
//     }
// };

// console.log(employee.name)
// console.log(employee.department.name)
// console.log(employee.department.team)

// employee.department.team = "Backend";
// employee.department.location = "Mumbai";

// employee.department.name="IT Development"
// employee.department.team = "Full Stack"
// employee.department.location = "Mumbai"

// employee.department.salary = 3500
// delete employee.department.team
// console.log(employee.department);

//******concept: Accessing Nested Objects with Bracket Notation */
// let property = "location"
// console.log(employee.department[property])


// Remember:
// - Dot notation: employee.department.salary
// - Bracket notation: employee.department[key]

// let user = {
//     name: "Sayali",
//     city: "Pune"
// };
// let result = delete user.city;// true
// console.log(result);// true
// console.log(user.city);//undefine

// let company = {
//     name: "BugBattlers",
//     office: {
//         city: "Pune",
//         department: {
//             name: "Development",
//             employees: 10
//         }
//     }
// };

// console.log(company.name)
// console.log(company.office.city)
// company.office.department.employees = 15
// company.office.department.teamLead = "sayali"
// console.log(company.office.department)

//******************Topic: Object Methods******************/
// 1. What is an Object Method?
// When a function is stored inside an object as a property, it is called an Object Method.

// Simple meaning: Object ke andar function store karna is called an Object Method.
// let employee= {
//     name:"Sayali",
//     greet:function(){
//         console.log("Hello sayali")
//     }
// }
// employee.greet();//Hello Sayali

// let product = {
//     name: "Laptop",
//     price: 50000,
//     showname:function(){
//         console.log("hello Laptop")
//     },
//     showprice:function(){
//         console.log("product price is 50000")
//     }
// };
// product.showname()
// product.showprice()


// let product = {
//     name: "Laptop",
//     price: 50000,

//     showName: function() {
//         console.log(this.name);
//     },

//     showPrice: function() {
//         console.log(this.price);
//     }
// productroduct.name = "Mobile";
// prompt.price = 25000
// product.showName();
// product.showPrice();

// let bankAccount = {
//     accountHolder: "Sayali",
//     balance: 10000,

//     showBalance: function() {
//         console.log(this.balance);
//     },

//     deposit: function() {
//         this.balance += 2000;
//     }
// };

// bankAccount.showBalance();

// bankAccount.deposit();

// bankAccount.showBalance();

//**topic: JavaScript this Keyword in Objects***** */
// this Keyword : this refers to the current object inside a regular object method.

// let employee = {
//     name:"sayali",
//     salary:25000,

//     showdeatils:function(){
//         console.log(this.name);
//         console.log(this.salary)
//     }
// }
// employee.showdeatils()

//*********Topic 9: Object Destructuring 🚀
// 1. What is Object Destructuring?
// Object Destructuring allows us to extract properties from an object and store them in variables easily.

// Simple meaning: Object मधून properties काढून variables मध्ये store करणे.
// 2. Syntax
// let { propertyName } = objectName; */

// let employee ={
//  name:"sayali",
//  age:24,
//  salary:3000000,
//  city:"seoul"
// }
// let{name, salary} = employee;
// console.log(name)
// console.log(salary)


// let product = {
//     name: "Laptop",
//     price: 50000,
//     brand: "Dell",
//     stock: 10
// };
// let{ name, price, brand} = product;
// console.log(name)
// console.log(price)
// console.log(brand)

// let product ={
//     name:"mobile",
//     price: 20000,
// };
// let{name: productName} = product;
// console.log(productName)//mobile
// console.log(name)


// let employee ={
//     name:"sayali",
//     role:"Frontend Developer",
//     salary:30000,
//     city:"pune"
// }
// let {name,role, salary} = employee;
// console.log(name)//sayali
// console.log(role)//Frontend Developer
// console.log(salary)//30000

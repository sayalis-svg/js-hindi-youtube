// ********JavaScript Functions – Concept 1"************************
// 1. What is a Function?
// A function is a reusable block of code designed to perform a specific task.

// Instead of writing the same code repeatedly, we write it once inside a function and execute it whenever required.

// function welcomeUser(){
//     console.log("welcome sayali");
// }

// welcomeUser();//welcome sayali
// welcomeUser();//welcome sayali
// Part	            Meaning
// function	        Keyword used to declare a function
// welcomeUser	    Function name
// ()	            Parentheses for parameters
// {}	            Function body
// console.log()	Task performed by the function
// welcomeUser()	Function call

// Important concept: Function Declaration vs Function Call
// - Function declaration defines what the function should do.
// - Function call executes the function.

//*******Concept 2: Function Calling and Reusability******************* */

// function calculateTotal(){
//     let price =500;
//     let quantity = 2;
//     let total = price*quantity;
//     console.log(total);//nothing
// }

//****2. Function Call******
// function calculateTotal(){
//     let price =500;
//     let quantity=2;
    
//     let total = price*quantity;
//     console.log(total)
// }
// calculateTotal();//1000

//3. Calling a Function Multiple Times
// function calculateTotal(){
//     let price =500;
//     let quantity=2;
    
//     let total = price*quantity;
//     console.log("Total:",total)
// }
// calculateTotal();//1000
// calculateTotal();//1000
// calculateTotal();//1000

//Example
// function showMessage() {
//     console.log("Hello Developer");
// }

// console.log("Start");
// showMessage();
// console.log("End");
//  Start → Hello Developer → End

//*****Concept 3: Parameters and Arguments*****/
// Parameters are variables written inside the parentheses of a function declaration. 
// They receive values when the function is called.

//  function calculateTotal(price,quantity){
//     total = price * quantity
//     console.log(total);
//  }
// price is a parameter.
// quantity is a parameter.

// What are Arguments?
// Arguments are the actual values passed to a function when calling it.

// function calculateTotal(price,quantity){
//     let total = price*quantity;
//     console.log(total);
// }
// calculateTotal(500,2);//Arguments


// ******* Parameters vs Arguments
// Parameters	                        Arguments
// Defined in function declaration 	Passed during function call
// Act as receiving variables	        Provide actual values
// Example: price, quantity	        Example: 500, 2

// function calculateTotal(price,quantity){
//     let total = price * quantity;
//     console.log("Total:",total);
// }
// calculateTotal(100,2)
// calculateTotal(5578,6)
// calculateTotal(600,3)

// The same function handles different values without changing its code.
//This is called code reusability.
//Parameters receive values; arguments supply values.

//****Concept 4: Return Statement*******
//The return statement sends a value from a function back to the place where the function was called

// Example 1: Function without return

// function calculateTotal( price,quantity){
//     let total = price * quantity;
//     console.log(total)//1000
// }
// let result = calculateTotal (500,2);
// console.log("Result : ",result)


// 1000
// Result :  undefined
//Important: console.log() displays a value. 
// It does not return that value from your function.

//2. Function with return
// function calculateTotal(price, quantity) {
//     let total = price * quantity;
//     return total;
//     console.log("sayali");
// }    

// let result = calculateTotal(500,2)
// console.log(result)
// console.log("Result : ",result)



//*********** Important: Code after return does not execute
// function calculateTotal(price, quantity) {
//     let total = price * quantity;
//     return total;
//     console.log("sayali");//Code after return does not execute
// }    

// let result = calculateTotal(500,2)
// console.log(result)
// console.log("Result : ",result)


//Real-World Developer Scenario
//The application needs to calculate the final price and use that value in other calculations.

// function calculateFinalPrice(price,discount){
//     let finalprice = price-discount;
//     return finalprice;
// }
// let productprice = calculateFinalPrice(2000, 500)
// let gst = productprice * 0.18;
// let payableAmount = productprice + gst;

// console.log("Final Price: ",productprice);
// console.log("GST : ",gst)
// console.log("Payable Amount : ", payableAmount)

// Important Difference: return vs console.log()
// return	                                    console.log()
// Sends a value back to the caller	            Displays a value in the console
// Can be stored in a variable	                Does not provide the logged value as a function result
// Ends the current function	                Does not end the function
// Used for reusable calculations	            Mainly used for debugging and displaying output

//**Concept 5: Default Parameters** */

// 1. What are Default Parameters?
// A default parameter is a value automatically assigned to a function parameter when the caller does not provide an argument, or provides undefined.

// Example 1: Without Default Parameter

// function welcomeuser(name){
//     console.log("Welcome " + name)
// }
// welcomeuser("sayali")//Welcome sayali
// welcomeuser();//Welcome undefined

//***2. Using Default Parameters**** */
// function welcomeuser(name = "Guest"){
//     console.log("Welcome to Your World " + name);
// }
// welcomeuser("sayali")//Welcome to Your World sayali
// welcomeuser()//Welcome to Your World Guest

//**3. Default Parameters with Multiple Parameters */
// function calt(price,quantity=1){
//    let total = price*quantity;
//    return total;
// }
// console.log(calt(100,3))//300
// console.log(calt(600,1))//500

//**4. Important: Undefined vs Null */
//A default parameter is used when the argument is missing or explicitly undefined.

// function showName(name = "Guest"){
//     console.log(name)
// }
// showName();//Guest
// showName(undefined)//Guest
// showName(null)//null

// 5. Real-World Developer Scenario
// Imagine a product application where quantity should default to 1 if the user does not specify it.
// function calculateProductPrice(price,quantity = 1){
//     return price * quantity;
// }
// let product1  =calculateProductPrice(1200,2)
// let product2 = calculateProductPrice(800)
// console.log("Product1 :",product1)
// console.log("Product2 :",product2)

// function calculateBill(amount, deliveryCharge = 50) {
//     return amount + deliveryCharge;
// }

// console.log(calculateBill(500));//550
// console.log(calculateBill(500, 0));//500

//**Concept 6: Function Expression***/
// Key difference:
// - Function Declaration: function greet() {}
// - Function Expression: const greet = function() {}
// In a function expression, a function is assigned to a variable.

// const greet = function() {
//     console.log("Hello Developer");
// };
// greet();

// const showMsg = function(){
//     console.log("welcome");
// }
// console.log("start")
// showMsg();
// console.log("End")

//**Concept 7: Function Declaration vs Function Expression *****/
//One important difference is Hoisting.

// greet();
// function greet(){
//     console.log("welcome")//welcome
// }

// greet();
// const greet = function(){
//     console.log("Hello")
// }
// This gives an error because greet cannot be accessed before its initialization.

//Important interview difference
// Function Declaration	Function Expression (const)
// Can be called before declaration	Cannot be called before initialization
// Function is hoisted	Variable follows const initialization rules
// function greet() {}	const greet = function() {}

// Remember: const function expressions cannot be accessed before initialization because of the Temporal Dead Zone (TDZ).

// greet();

// const greet = function() {
//     console.log("Hello Developer");//ReferenceError
// };
// 1.JavaScript creates the greet variable during the creation phase.
// 2.Because it uses const, it remains uninitialized in the Temporal Dead Zone (TDZ).
// 3.JavaScript reaches greet().
// 4.It tries to access greet before initialization.
// 5.ReferenceError occurs.

// Important interview point
// - var → hoisted and initialized with undefined.
// - let and const → hoisted but remain uninitialized until declaration is evaluated.
// - Function declaration → function can be called before its declaration.

//***Concept 8: Arrow Functions*********** */
//const functionName = (parameters) => {
    // function body
// };

//Normal function expression:
// const greet =function(){
//     console.log("Sayali")
// };
// greet()

//Arrow function:
// const greeet =() => {
//     console.log("Hello")
// }
// greeet()

// const name =() =>{
//     console.log("Sayu")
// }
// name()

//****Concept 8: Arrow Function — Parameters** */
//Normal
// function calt(price,qunatity){
//     return price + qunatity;
    
// }
// console.log (calt(500,2));

// ARROOW FUNCTION
// const calt1 = (price1, quantity1) => {
//    return price1 + quantity1;
// }
// console.log(calt1(200,4))

//Arrow parameters
// const calt1 = (price1, quantity1) => {
//    return price1 + quantity1;
// }
// console.log(calt1(200,4))

//Single parameter shortcut
// const greet = name =>{
//     return "Helloo " + name ;
// }
// console.log(greet("sayali"));//Hello sayali

//**Concept 9: Implicit Return in Arrow Functions******/
//normal return
// const calculateTotal = (price, quantity) => {
//     return price * quantity;
// };

//******Implicit Return*****
// const calculateTotal = (price, quantity) => price * quantity;

// Important rules
// Syntax	Meaning
// () => 100	Returns 100
// () => { return 100; }	Returns 100
// () => { 100 }	Returns undefined

// Developer use: You'll frequently see implicit returns in React, especially with array methods such as .map() later in your learning roadmap.
//Example
// const g =price => price*0.10;
// console.log(g (2000))//200

// const getPrice = () => {
//     500;
// };
// Returns undefined, because there is no explicit return.

// ****Functions — Concept 10: Returning Objects from Arrow Functions
// const getproduct = () => {
//     return{
//         name: "Laptop",
//         price:50000
//     };
// };
// console.log(getproduct())

//***Arrow function shortcut for returning objects
// There is one important syntax rule: wrap the object in parentheses.
//Why? Without parentheses, JavaScript interprets {} as the function body rather than an object expression.
// const getProduct = () => ({
//     name: "Laptop",
//     price: 50000
// });

// const getUser = () => ({
//     name: "Sayali",
//     role: "Developer"
// });

// console.log(getUser().role);

//***********Important syntax difference****************** */
// Correct — implicit object return:
// const getUser = () => ({
//     name: "Sayali"
// });

// Incorrect — does not return an object:
// const getUser = () => {
//     name: "Sayali";//The second example returns undefined.
// };


//******Concept 11: Local Scope vs Global Scope******************************************** */
// where a variable can be accessed. This is called Scope.
// JavaScript variables declared inside a function are generally available only inside that function.

// 1. Global Scope
//A variable declared outside a function can be accessed from different parts of the program.
// let company = "Bugbattlers";
// function showCompany(){
//     console.log(company)
// }
// showCompany(); //Bugbattlers
// console.log(company);//Bugbattlers

//2. Local Scope
// A variable declared inside a function can be accessed only inside that function.
// function calculateTotal(){
//     let price = 500;
//     let quantity = 3;
   
//     console.log(price * quantity)
// }
// calculateTotal()//1500
//console.log(price);//ReferenceError

//******Concept 12: Block Scope — let and const**************************************** */
// A block is code written inside { }, such as an if statement.
// Variables declared using let and const inside a block are accessible only within that block.
// if(true){
//     let message="Hello Developer";
//     console.log(message)
// }
// console.log(message)//ReferenceError


// Developer scenario
// In a login form, you might declare a temporary error message inside an if block. 
// Keeping it block-scoped prevents accidental access elsewhere.

// let price = 1000;

// if (true) {
//     let discount = 200;
//     console.log(price - discount);
// }
// console.log(price);//800, 1000, then ReferenceError
// console.log(discount);

// Remember:
// - let → Block scoped.
// - const → Block scoped.
// - var → Function scoped (we'll compare this separately when needed).

//******Concept 13: Nested Functions************************************ */
//A nested function is a function declared inside another function.

// function outerfunction(){
//     console.log("Outer Function")

//     function innerfunction(){
//         console.log("Inner Function")
//     }
//     innerfunction();
// }
// outerfunction()

// innerfunction()// we cannt access outer side of function but we can access inner function inside outerfunction


//******Quick clarification: var vs let vs const******************************************************** */
//var — Function scoped
// if(true){
//     var city = "pune"
// }
// console.log(city)//pune

//let — Block scoped
// if(true){
//     let city = "pune";
// }
// console.log(city) //ReferenceError

//const — Block scoped
// if(true){
//     const city = "pune";
// }
// console.log(city) //ReferenceError

// Developer best practice:
// - Prefer const by default.
// - Use let when reassignment is required.
// - Avoid var in modern JavaScript unless maintaining older code.

//Concept 14: Function Scope and Nested Function Access

// One important rule:

// A nested function can access variables from its parent function, 
// but the parent function cannot directly access variables declared inside the nested function.

// function outer(){
//     let username="Sayali";

//     function inner(){

//          let role ="Developer";

//         console.log(username);//sayali
//         console.log(role);//Developer
//     }
//     inner();//Sayali, Developer 

//     console.log(username)//sayali
//     console.log(role)//ReferenceError
// }
// outer();
// Remember this rule
// - Inner function can access its outer function's variables.
// - Outer function cannot directly access inner function's local variables.
// This is called Lexical Scope.


// function outer (){
//     let price = 500

//     function inner(){
//         let discount = 100;
//         return price-discount;
//     }
//     console.log(inner());
// }
// outer();//400

// Concept	One-line answer
// Hoisting	           JavaScript processes declarations before code execution.
// TDZ	                   Period when let and const exist but cannot yet be accessed.
// Function Declaration	Function defined using a function declaration statement.
// Function Expression	   Function assigned to a variable or expression.
// Implicit Return	Arrow function automatically returns a single expression without return.


//Concept 15: Callback Functions
// A callback function is a function passed as an argument to another function, so the receiving function can execute it.
// This is an important concept in JavaScript and frequently used in React, event handling, and asynchronous programming.

function greet(name){
    console.log("Hello" + name);
}
function processUser(callback){
    console.log("sayali")
}
// ****Virtual execution flow****
// 1. greet is defined.
// 2. processUser is defined with a parameter named callback.
// 3. processUser(greet) is called.
// 4. The greet function is passed as an argument.
// 5. Inside processUser, callback("Sayali") executes.
// 6. JavaScript runs greet("Sayali").
// 7. Output: Hello Sayali.










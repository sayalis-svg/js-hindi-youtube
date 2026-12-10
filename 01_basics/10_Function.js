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

// function greet(name){
//     console.log("Hello" + name);
// }
// function processUser(callback){
//     console.log("sayali")
// }
// ****Virtual execution flow****
// 1. greet is defined.
// 2. processUser is defined with a parameter named callback.
// 3. processUser(greet) is called.
// 4. The greet function is passed as an argument.
// 5. Inside processUser, callback("Sayali") executes.
// 6. JavaScript runs greet("Sayali").
// 7. Output: Hello Sayali.

// processUser(greet);   // Pass function reference
// processUser(greet()); // Execute function immediately and pass its result

// function calculate(a,b,callback){
//     let result = a+b;
//     callback(result);
// }
// function showResult(value){
//     console.log(value);
// }
// calculate(10,20,showResult)

// Real-world example: E-commerce checkout payment
// Scenario: A customer purchases a laptop for ₹50,000.

// After the payment is successful:
// 1. Payment system confirms the payment.
// 2. Order status changes to Paid.
// 3. Success message is displayed.
// 4. Invoice generation can be triggered.
// We will use a callback to execute the success actions after payment succeeds.

//step1: success callback function
// function paymentsuccess (orderId){
//     console.log("Payment successful!");
//     console.log("Order ID",orderId);
// }

// //step2:payment processing function
// function processPayment(amount,callback){
//     console.log("Processing payment....");
//     console.log("Amount:$" + amount)

//     //simulating successful payment
//     let paymentStatus = "success";
//         if(paymentStatus === "success"){
//              let orderId = "ORD101";
//              callback(orderId);
//         }
// }

// //step3:Execute payment
// processPayment(50000,paymentsuccess);

//****Another practical use: Payment failure
// function paymentSuccess(){
//     console.log("Order place successfully!")
// }
// function paymentFailed(){
//     console.log("Payment failed. Please try again")
// }
// function processpayment(amount, successCallback, failurCallback)
// {
//     console.log("Processing $" + amount);

//     let paymentStatus = "failed";

//     if(paymentStatus === "success"){
//         successCallback();
//     }else{
//         failurCallback();
//     }
// }

// processpayment(50000,paymentSuccess, paymentFailed);

//*************************************************** */
// function showMessage() {
//     console.log("Order successful");
// }

// function checkout(callback) {
//     console.log("Checkout started");

//     callback();
// }

// checkout(showMessage);

// Remember this difference
// Code	Meaning
// checkout(showMessage)	Pass function as callback
// checkout(showMessage())	Execute function immediately and pass its return value
// callback()	Execute the function stored in callback


// function sendEmail(){
//     console.log("Email sent successfully");
// }

// function registerUser(callback){
//     console.log("User registered");
//     callback();
// }
// registerUser(sendEmail);
// User registered
// Email sent successfully

//***********Important concept*************************
// The order depends on where the callback is called inside the receiving function.

//Callback Functions — Concept 15 Callback with parameters
 
// function showOrder(orderId){
//     console.log("Oder ID:", orderId);
// }
// function placeOrder(callback){
//     let orderId = "ORD101";

//     console.log("Order placed");

//     callback(orderId)
// }
// placeOrder(showOrder);
// Order placed
// Oder ID: ORD101

//************************************* */
// function calculateTotal(price, quantity, callback) {
//     let total = price * quantity;
//     callback(total);
// }

// function showTotal(amount) {
//     console.log("Final Total:", amount);
// }

// calculateTotal(500, 3, showTotal);

// Scenario: Shopping Cart
//  function displayBill(amount){
//     console.log("Final Bill: ", amount);
//  }

//  function calculateBill(price, quantity, callback){
//    let discount = 200;
//     let amount = price * quantity - discount;
//     callback(amount)
//  }
//   calculateBill(800, 2, displayBill );//Final Bill:  1400

//****Functions – Callback with Anonymous Function****** */
//1.JavaScript also allows us to pass a function directly without giving it a separate name.
// This is called an Anonymous Callback Function.

// function calculatesBill(price, quantity, callback){
//     let total = price*quantity;
//     callback(total);
// }
// calculatesBill(800, 2, function(amount){
//     console.log("Final Bill: ",amount)
// });
// 2. Execution Flow
// 1. JavaScript calls calculateBill(800, 2, ...).
// 2. price receives 800.
// 3. quantity receives 2.
// 4. The anonymous function is passed into the callback parameter.
// 5. total becomes 800 * 2 = 1600.
// 6. callback(total) executes the anonymous function.
// 7. amount receives 1600.
// 8. The final bill is printed.

// Developer perspective: Anonymous callbacks are useful 
// when a function is needed only once, such as event handling, array methods, and asynchronous operations.


// function calculateprice(price,callback){
//     total = price + 100;
//     callback(total)
// }
// calculateprice(10000, function(amount){
//     console.log("Final Amount: ",amount);
// })//Final Amount:  10100

// One Important Callback Concept
// What is the difference?
// processOrder(displayMessage);   // A
// processOrder(displayMessage()); // B


// - A: Passes the function reference.
// - B: Calls the function immediately and passes its return value.
// This distinction is important in real React event handlers too.

//**Function Reference vs Function Execution in JavaScript */
// 1. Function Reference
// A function reference means passing or storing the function itself without executing it.

// Syntax:
// function greet() {
//     console.log("Hello Sayali");
// }

// let message = greet;

// message();

// Execution Flow:
// 1. JavaScript creates the greet function.
// 2. message = greet assigns the function reference to message.
// 3. No function execution happens at the assignment.
// 4. message() calls the function.
// 5. "Hello Sayali" is printed.
// Think of it as giving someone a phone number. You are sharing the contact, not making the call.

// 2. Function Execution
// Function execution means calling a function using parentheses ().

// Function execution means calling a function using parentheses ().

// Syntax:
// function greet() {
//     console.log("Hello Sayali");
// }

// greet();

// Execution Flow:
// 1. JavaScript creates the function.
// 2. greet() calls the function.
// 3. The function body executes immediately.
// 4. "Hello Sayali" is printed.

// 3. Main Difference
// Function Reference	Function Execution
// greet	greet()
// Does not execute immediately	Executes immediately
// Refers to the function	Calls the function
// Can be passed as a callback	Passes the return value if used as an argument

// 4. Important Developer Example – Callback
// function showMessage() {
//     console.log("Welcome!");
// }

// function processUser(callback) {
//     console.log("Processing user...");
//     callback();
// }

// // Function reference
// processUser(showMessage);
// Processing user...
// Welcome!
// Here, showMessage is passed as a reference. It executes later when callback() is called.

// What happens if we use showMessage()?
// function showMessage() {
//     console.log("Welcome!");
// }

// function processUser(callback) {
//     console.log("Processing user...");
//     console.log(callback);
// }

// processUser(showMessage());
// Welcome!
// Processing user...
// undefined

// 5. Real-World React.js Example
// This distinction is especially important in React event handlers.

// Correct – Function Reference
// function handleSubmit() {
//     console.log("Form Submitted");
// }

// <button onClick={handleSubmit}>
//     Submit
// </button>
// React receives the function reference and calls it when the user clicks.


// Incorrect for this use case – Immediate Execution
// <button onClick={handleSubmit()}>
//     Submit
// </button>
// Here, handleSubmit() executes during rendering instead of waiting for the click.

// 6. Quick Revision
// Remember this rule
// functionName                                Reference
// Passing or assigning the function itself.

// functionName()                              Execution
// Calling the function immediately.


// function calculate() {
//     console.log("Calculating...");
//     return 500;
// }

// let result = calculate;

// console.log(result);//[Function: calculate]
// - calculate passes the function reference to result.
// - No () means the function does not execute.
// - console.log(result) displays the function itself.

//*********** */
// function calculateTotal(price, quantity) {
//     let total = price * quantity;
//     return total;
// }

// let bill = calculateTotal(500, 3);

// console.log(bill);

// //********* */
// function calculateBill(amount, delivery = 50) {
//     return amount + delivery;
// }

// console.log(calculateBill(500, 0));
// console.log(calculateBill(500));

// //******************** */
// greet();

// function greet() {
//     console.log("Hello Developer");
// }
// //*********** */
// const calculate = (a, b) => a * b;

// console.log(calculate(10, 5));

// //***************** */
// function calculate(a, b) {
//     console.log(a + b);
// }

// let result = calculate(10, 20);

// console.log("Result:", result);

// //************** */
// function showUser() {
//     let username = "Sayali";
//     console.log(username);
// }

// showUser();

// console.log(username);
//Sayali
//ReferenceError: username is not defined

// Remember: Variables declared inside a function using let or const are function-local and 
// cannot be accessed directly outside it.

//************************ */
// function calculateBill(price, callback) {
//     let total = price + 100;
//     callback(total);
// }

// function displayBill(amount) {
//     console.log("Final Bill:", amount);
// }

// calculateBill(500, displayBill);// Final Bill: 600
// Remember: A callback allows one function to execute another function at a specific point in its execution.

//**************************************************** */
// if (true) {
//     var a = 10;
//     let b = 20;
//     const c = 30;
// }

// console.log(a);
// console.log(b);
// console.log(c);// 10, then ReferenceError

//*********************************** */
// greet();

// const greet = function() {
//     console.log("Hello Developer");//ReferenceError: Cannot access 'greet' before initialization
// };

//****************************************************** */
// function calculate() {
//     console.log("Calculating...");
//     return 500;
// }

// let result = calculate;

// console.log(result());//Calculating...
                        //500
//********************* */
//  function first(callback) {
//     console.log("First");

//     callback();

//     console.log("Third");
// }

// function second() {
//     console.log("Second");
// }
// first(second);  
//  First
// Second
// Third                    

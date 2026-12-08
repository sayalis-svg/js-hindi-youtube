// Why do developers need loops?
// Imagine you are building an e-commerce website.

// You need to display 100 products on a page.

// Without loops, you might write:
// console.log("Product 1");
// console.log("Product 2");
// console.log("Product 3");
// console.log("Product 4");
// console.log("Product 5");
// for (let i = 1; i <= 5; i++) {
//     console.log("Product " + i);
// }
// Product 1
// Product 2
// Product 3
// Product 4
// Product 5

// for(let i=1; i<=5; i++)
// {
     // console.log("product id:",i) //traditional way
     // console.log("product Id:" +i)//String Concatenation.
//     console.log(`Product Id: ${i}`);
// // }


// 3. Three ways to write this
// Method 1 – String concatenation
// console.log("Product ID: " + i);
// Method 2 – Template literals (recommended)
// console.log(`Product ID: ${i}`);
// Method 3 – Comma in console.log
// console.log("Product ID:", i);
// All three display the product ID, but template literals are particularly useful 
// when building dynamic strings.

//  let price = 500;
//  let quantity = 2;
//  console.log(price + quantity);//502
//  console.log("Total:" + price + quantity);//Total: 5002
//  console.log("Total:"+(price+quantity))//Total:502


// let a = 10;
// let b = 20;

// console.log("Result: " + a + b);
// console.log("Result: " + (a + b));
// console.log(a + b + " Result");

// Important developer concept: Evaluation order
// Remember these rules:
// 1. Parentheses execute first.
// 2. Without parentheses, operators of equal precedence are evaluated left to right.
// 3. When + encounters a string, it performs string concatenation.
// Frontend application: This matters when dynamically displaying prices, quantities, totals, and messages in React.


// for (let i=1 ; i<=10 ; i++) {
//     console.log(`Product ID: ${i}`) 
// }

// *************break and continue***********
// break → Immediately stops the entire loop.
// continue → Skips the current iteration and moves to the next one.

// for(let i = 1; i<=5; i++)
//     {
//         if(i === 3){
//         // break;//1,2
//         continue;//1,2,4,5
//     }
//     console.log(i)
//     }

// for( let i=0;i<=6;i++)
//     {
//         if(i===4)
//         {
//             break;
//         }
//         console.log(i)//1,2,3
//     }    
// ***Difference between break and continue**************
// break	                 continue
// Stops the entire loop	 Skips current iteration
// No more iterations	     Next iteration continues
// Used to stop searching	 Used to skip unwanted items

// for(let i=1; i<=5;i++){
//     if(i === 2 || i=== 4)
//     {
//         continue;
//     }
//     console.log(i);//1,3,5
// }

// for(i=0;i<=5;i++)
// {
//     if(i===3){
//         continue;
//     }
//     console.log(`Product ${i} is Available`);
// }

//******while loop*****
//A while loop repeats code as long as its condition is true.

// let i=1;
// while(i<=5){
//     console.log(i);//1,2,3,4,5
//     i++;
// }

// for loop	                                       while loop
// Initialization, condition and update together	   Written separately
// Useful when iteration count is known	           Useful when repetition depends on a condition
// Common for counting	                               Common for condition-based repetition

// Real-project example: Repeating an operation while a user still has attempts remaining.

// let i = 1;

// while (i <= 3) {
//     console.log(i);
// }//Runs infinitely, printing 1 repeatedly
// ************Live-project importance**************
// Infinite loops can cause:
// - Browser freezing.
// - High CPU usage.
// - Application becoming unresponsive.

// let i = 1;

// while (i <= 5) {
//     console.log(i);//1,3,5
//     i += 2;
// }

// **********do...while loop******
//while checks the condition first, then executes the code.
// do while executes the code first, then checks the condition.

// do {
//     // Code to execute
// } while (condition);

// let i=1;
// do{
//     console.log(i);//1,2,3,4,5
//     i++;
// }while(i<=5)

// let i=10;
// do{
//     console.log(i)
// }while(i<=5)


// let count=5;
// do{
//     console.log(count);//5
// count++;
// }while(count <=3 )

//************Nested Loops************
// Nested loops mean a loop inside another loop.

// They are useful for:
// - Creating tables and grids.
// - Generating seat layouts.
// - Building multi-row UI structures.
// - Working with two-dimensional data.

// for (let i = 1; i <= 3; i++) {

//     for (let j = 1; j <= 2; j++) {
//         console.log("i:", i, "j:", j);
//     }

// }
// *****************Important execution rule

// The inner loop completes all its iterations before the outer loop moves to its next iteration.
// Total executions = 3 × 2 = 6 timesImportant rule:
// When the outer loop runs once, 
// the inner loop completes all its iterations before the outer loop moves to its next iteration.


// for(i=1; i<=5; i++){
//     for(j=1; j<=6 ; j++){
//         console.log("seat")
//     }
// }

// for(let row =1; row<=3 ; row++){
//         for(let seat=1; seat<=3; seat++){
//     console.log(`Row${row} - Seat${seat}`);
//     }
// }



//  for (i=1 ; i<=4 ;i++){
//     let pattern = "";//reset for every row

//     for(j=1 ; j<=i; j++)
// //j <= i means the inner loop runs according to the current outer loop value.
//         {
//         pattern +="*"; //It adds one star to the existing string
//          }
//   console.log(pattern)
// }


//* * * *
// * * *
// * *
// *

// for (let i = 4; i >= 1; i--) {

//     let pattern = "";

//     for (let j = 1; j <= i; j++) {
//         pattern += "* ";
//     }

//     console.log(pattern);
// }

// for(let i=1;i<=4;i++){
//     let pattern="";
//     for(let j=1;j<=i;j++){
//         pattern +="* ";
//     }
//     console.log(pattern);
// }
// for(let i=4 ; i>=1 ; i--){
//     let patter=""
//     for(let j=1;j<=i;j++)
//     {
//         patter+="* "
//     }
//     console.log(patter)
// }
// * 
// * * 
// * * * 
// * * * * 
// * * * * 
// * * * 
// * * 
// * 

// Pattern 3: Number triangle 🔢
// 1
// 1 2
// 1 2 3
// 1 2 3 4
// - Row 1 → 1
// - Row 2 → 1 2
// - Row 3 → 1 2 3
// - Row 4 → 1 2 3 4
// Notice something?
// The row number determines how many numbers we print, 
// but the inner loop prints the actual number j instead of a star.

// for(let i=1;i<=4;i++){
//     let p="";//every new row starts with an empty string.
//     for(let j=1;j<=i;j++){
//         p +=j +" ";
//     }
//     console.log(p);
// }
// When i = 1:
// - p = ""
// - j = 1 → p = "1 "
// - Inner loop ends → prints 1
// When i = 2:
// - p resets to ""
// - j = 1 → p = "1 "
// - j = 2 → p = "1 2 "
// - Inner loop ends → prints 1 2

//********************************************** */
// 1 2 3 4 
// 1 2 3 
// 1 2 
// 1 
// for(i=4 ;i>=1;i--){
//     let p ="";
//     for(j=1;j<=i;j++){
//         p +=j +" ";
//     }
//     console.log(p)
// }


// for(let row =1 ;row<=3;row++){
//     for(let col=1;col<=4;col++){
// console.log(`row${row},column${col}`)
//     }
// }

//****************************************** */
//  for(let i=4;i>=1;i--){
//     let p="";
//     for(let j=1;j<= 5-i;j++){
     
//        p += i + " ";
//     }
//     console.log(p);
//  }

// 4 
// 3 3 
// 2 2 2 
// 1 1 1 1 

//******************************************/
// for (let i = 1; i <= 4; i++) {
//     let p = "";

//     for (let j = 4; j >= i; j--) {
//         p += "* ";
//     }

//     console.log(p);
// }
// * * * * 
// * * * 
// * * 
//*




// for (i=1 ;i<=4;i++){
//     let p=""
//     for(j=i; j>=1; j--){
//         p += j + " ";
//     }
//     console.log(p);
//}
// 1 
// 2 1 
// 3 2 1 
// 4 3 2 1 

// for (let i = 1; i <= 4; i++) {
//     let p = "";

//     for (let j = 1; j <= i; j++) {
//         p += (i * j) + " ";
//     }
//     console.log(p);
// }
// 1
// 2 4
// 3 6 9
// 4 8 16 

// for (let i = 1; i <= 4; i++) {
//     let p = "";

//     for (let j = 1; j <= i; j++) {
//         p += j + " ";//
//     }

//     console.log(p);
// }
// 1 
// 1 2 
// 1 2 3 
// 1 2 3 4 

//
//*****************Important concept: for...of loop***************************
// let products =["lapi","mobile","tablet"]
// for(let product of products){
//     console.log(product)
// }

// let products = ["Laptop", "Mobile", "Tablet"];

// for (let product of products) {
//     console.log(`Product Name: ${product}`);
// }

// let name = "SAYALI";

// for (let char of name) {
//     console.log(name);
// }
// SAYALI
// SAYALI
// SAYALI
// SAYALI
// SAYALI
// SAYALI

//************for...in ***************** */
// for...of → gives values from an iterable.
// for...in → gives property keys.

// let student={
//     name:"sayali",
//     age:24
// };
// for(let key in student){
//     console.log(student);//{ name: 'sayali', age: 24 }
//                           //{ name: 'sayali', age: 24 }
// }

// let student = {
//     name: "Sayali",
//     age: 25,
//     city: "Pune"
// };

// for (let key in student) {
//     console.log(key);//name,age,city
// }

// let student={
//     name:"sayali",
//     age:24
// };
// for(let key in student){
//     console.log(student[key]);//sayali,24
// }
//*****break with for...of */

// let name="sayali";
// for(let char of name){
//     if(char === "a"){
//         break;
//     }
//     console.log(char)//s
// }

// let name = "sayali";

// for (let char of name) {
//     if (char === "a") {
//         continue;
//     }

//     console.log(char);//s y l i
// }
//***Write a for...of loop that prints only the vowels from this string: */
// let word = "javascript";
//  for(char of word)
//  {
//     if(
//         char === "a" || 
//         char === "e" ||
//         char === "i" || 
//         char === "o" || 
//         char === "u"
//     )
//        { console.log(char) }
//  }
 

// let word = "javascript";

// for (let char of word) {
//     if (char === "a" && char === "e") {
//         console.log(char);//noting
//     }
// }

// let word = "javascript";
// let count = 0;

// for (let char of word) {

//     if (
//         char === "a" ||
//         char === "e" ||
//         char === "i" ||
//         char === "o" ||
//         char === "u"
//     ) {
//         count++;
//     }
// }
// console.log("Total vowels:", count); //Total vowels: 3

// let word = "frontend";

// for (let char of word) {
//     if (char === "e") {
//         continue;
//     }

//     if (char === "n") {
//         break;
//     }

//     console.log(char);
// }

//**Write a for...of loop to print every character except "a" and "e" from: */
//  let word = "javascript";
//  for(let char of word){
//     if( char === "a"||
//         char === "e"
//     ){
//         continue;
//     }
//       console.log(char)  
//  }

// Write a loop for "developer" that:
// - Skips the character "e".
// - Stops when it reaches "p".
// - Prints all other characters before "p".

// let word ="developer"
// for (let char of word){
//     if( char === "e" ){
//         continue;
//     }

//     if( char === "p"){
//         break;
//     }
//     console.log(char)
// }

// d
// v
// l
// o


// **********Important difference:*********************
// - key → property name.
// - student[key] → property value.
// let product ={
//     name:"laptop",
//     price:50000,
//     brand:"dell"
// };
// for(let key in product ){
//     console.log(key);//name
//     console.log(product[key])//value
// }

//*******for...in vs for...of*************
// for...in	                     for...of
// Iterates over keys	             Iterates over values
// Commonly used with objects	     Commonly used with arrays and strings
// Returns property names	         Returns iterable values


//******** */ Practical example: Employee details
//Suppose an admin dashboard needs to display employee information.
// let employee ={
//      name:"sayali",
//      role:"Full Stack Developer",
//      salary: 300000000000,
//      city: "Pune"
// };
// for (let key in employee){
//      console.log(key + ":" + employee[key])
// }

// let product={
//      name:"laptop",
//      price:500000000,
//      brand:"APPLE",
//      stock:10
// }
// for(let key in product){
     // console.log(key + " : " + product[key])
     // console.log(key + " : " + product.key)/property doesn't exist, undefine output comes
//}
// name:laptop
// price:500000000
// brand:APPLE
// stock:10


//**********Remember this important rule
//product[key] → accesses the property using the variable's value.
//product.key → accesses a property literally named key.



// let product = {
//     name: "Laptop",
//     price: 50000
// };

// for (let key in product) {
//     if (key === "price") {
//         continue;
//     }
//     console.log(product[key]);//Laptop
// }

// let product = {
//     name: "Laptop",
//     price: 50000,
//     brand: "Dell",
//     stock: 10
// };
//  for( let key in product){
//      if(key === "stock"){
//           continue;
//      }
//      console.log(key + " : " + product[key])
//  }
// name : Laptop
// price : 50000
// brand : Dell


//*************Notes */
// Important interview rule
// - break → Stops the nearest loop.
// - continue → Skips the current iteration of the nearest loop.

// Important interview concept:
// while	do...while
// Checks condition first	Executes block first
// May execute zero times	Executes at least once






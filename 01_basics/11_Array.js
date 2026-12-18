// let fruits=[ "Apple","Banana", "Mango", "Stroberry"];
// console.log(fruits);

// 3. Important Characteristics
// - Arrays store multiple values.
// - Arrays are ordered.
// - Array indexing starts from 0.
// - Arrays can contain different data types.
// - Arrays are mutable (their elements can be changed).

// let details = ["sayali",24,true];
// console.log(details);

//*****Lesson 2: Creating Arrays & Accessing Elements**********/
//1. Creating an Array 
// Method 1 – Array Literal (Recommended)
// let student =["Rahul","priya","amit"];
// console.log (student)

// Method 2 – Using new Array()
// let students = new Array("Rahul","priya","amit");
// console.log (students)

// 2. Accessing Array Elements
// arrayName[index]

// 3. Accessing an Invalid Index

// let students = new Array("Rahul","priya","amit");
// console.log (students[0])//Rahul
// console.log (students[3])//undefined
// console.log (students[4])//undefined

// let product = ["laptop","mouse","keyboard", "monitor"]
// console.log(product[2])

// let studentDetails = ["Sayali", 24, "JavaScript", "Pune"];
// console.log(studentDetails[0])
// console.log(studentDetails[1])
// console.log(studentDetails[2])
// console.log(studentDetails[3])

// Updating Array Elements
// let fruits = ["apple","mango","banana"];
// fruits[1]= "orange";
// console.log(fruits)

// let productprices =[500, 800, 1200]
// productprices[0]=750;
// console.log(productprices)
// console.log(productprices[0])

// let fruits = ["apple","mango","banana", "stroberry"];
// console.log(fruits.length)//4
// console.log(fruits[fruits.length-1])//2
// console.log(fruits[fruits.length-1])

// let mark = [85, 90, 78, 95, 88]
// console.log(mark.length)
// console.log(mark[0])
// console.log(mark[mark.length-1])

// COMPLETED CONCEPTS
// - What is an Array?
// - Creating Arrays
// - Accessing Elements
// - Updating Elements
// - Array Length
//**********Concept: Adding Elements to an Array */
// 1. push() Method
// push() adds one or more elements to the end of an array.

// let fruit=["apple","banana"];
// fruit.push("mango")
// fruit.push("sayali")
// console.log(fruit);


// let cartItem =["laptop","mouse"]
// cartItem.push("keyboard")
// cartItem.push("monitor")//cartItem("keyboard", "monitor")
// console.log(cartItem)
// console.log(cartItem.length)

//unshift() = unshift() adds one or more elements at the beginning of an array.

// let cartItem =["keyboard", "mouse"];
// cartItem.unshift("laptop");
// cartItem.unshift("monitor");
// console.log(cartItem);//[ 'monitor', 'laptop', 'keyboard', 'mouse' ]
// console.log(cartItem.length);//4

//Concept: pop() Method pop() removes the last element from an array.
// let cartItem =["keyboard", "mouse"];
// removedItem = cartItem.pop();
// console.log(cartItem)//[ 'keyboard' ]
// console.log(removedItem)//mouse

// Important Developer Concepts
// - pop() modifies the original array.
// - Removes the last element.
// - Returns the removed element.
// - If the array is empty, it returns undefined.

// Method	        Action	 Position
// push()	          Add	 End
// unshift()	      Add	 Beginning
// pop()	         Remove	 End
// shift()	         Remove	 Beginning

//shift() Method = shift() removes the first element from an array and returns the removed element.
// let products = ["lap", "mou", "key"]
// let removedItem = products.shift();
// console.log(removedItem)//lap
// console.log(products)//[ 'mou', 'key' ]


// let shoppingcart = ["Laptop", "Mouse", "Keyboard", "Monitor"];
// let removedProduct = shoppingcart.shift();
// console.log(removedProduct)//Laptop
// console.log(shoppingcart)//[ 'Mouse', 'Keyboard', 'Monitor' ]
// console.log(shoppingcart.length)//3

//Concept: splice() Method
//splice() is particularly useful in real-world development because it can add, remove, or replace elements at any position in an array.

// let Product = ["Laptop", "Mouse", "Keyboard", "Monitor"];
// console.log(Product)
// console.log(Product.splice(1,2))
// console.log(Product.splice(1,1))

// Important: splice() Can Also Add Elements
// let fruits = ["apple", "mango", "peach"];
// fruits.splice(1, 0, "Banana");//add
// fruits.splice(3, 0, "orange");
// console.log(fruits)
// let abc = fruits.splice(1, 1, "bean")//replaceing
// console.log(abc)
// console.log(fruits)


// Replacing Elements Using splice()
// let products = ["Laptop", "Mouse", "Keyboard"];
// products.splice(1, 1, "Monitor");
// console.log(products);

// splice(1, 1, "Monitor")
// - 1 → Start at index 1.
// - 1 → Remove one element (Mouse).
// - "Monitor" → Insert replacement at index 1.

// splice() – Complete Quick Revision
//splice() modifies the original array and returns a new array containing the removed elements.
// Operation	Syntax	Result
// Remove	arr.splice(1, 1)	Removes 1 element
// Add	"arr.splice(1, 0, ""X"")"	Adds X at index 1
// Replace	"arr.splice(1, 1, ""X"")"	Replaces element at index 1

// let products = ["Laptop", "Mouse", "Keyboard"];
// let removed = products.splice(1, 1);

// console.log(products); // ["Laptop", "Keyboard"]
// console.log(removed);  // ["Mouse"]

//********** */
// Perform these operations:
// 1. Remove "Mouse" using splice() and store it in removedProduct.
// 2. Add "Webcam" at index 1 using splice().
// 3. Replace "Monitor" with "Printer" using splice().
// 4. Print the final array.
// 5. Print removedProduct.


// let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];
// let removedproduct = products.splice(1, 1)
// products.splice(1,0,"webcam")
// products.splice(3,1,"Printer")
// console.log(products)
// console.log(removedproduct)

// Concept: slice() Method
// Now let's learn an important distinction: slice() vs splice().

// slice() extracts a portion of an array and returns a new array without modifying the original array.

// array.slice(startIndex, endIndex);

// let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];
// let selectedproducts = products.slice(1,3);
// console.log(selectedproducts)
// console.log(products)

// splice()	                        slice()
// Modifies original array	        Does not modify original array
// Can add, remove, replace	        Extracts elements
// Can return removed elements	    Returns extracted elements

// - Two arguments: start and end (end excluded).
// - One argument: start until the end of the array.

// Important developer concept:
// - slice() → Does not modify the original array.
// - splice() → Modifies the original array.

//************************************************************ */
// Imagine an e-commerce dashboard where you want to display only selected products.

// let products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Printer"];
// let selectedProducts = products.slice(1,3)
// console.log(selectedProducts)//[ 'Mouse', 'Keyboard' ]
// console.log(products)// [ 'Laptop', 'Mouse', 'Keyboard', 'Monitor', 'Printer' ]


// Searching Array Elements
// We will learn:
// - includes()
// - indexOf()
// - lastIndexOf()
// Concept 1: includes()
// Checks whether an array contains a particular value. Returns true or false.

// let products = ["Laptop", "Mouse", "Keyboard"];

// console.log(products.includes("Mouse")); 
// console.log(products.includes("Monitor"));

//Concept 2: indexOf()
// indexOf() returns the index position of an element in an array.
// - If the element exists → returns its index.
// - If the element does not exist → returns -1.

// let products = ["Laptop", "Mouse", "Keyboard"];

// console.log(products.indexOf("Mouse"));    // 1
// console.log(products.indexOf("Keyboard")); // 2
// console.log(products.indexOf("Monitor"));  // -1

// Concept 3: lastIndexOf()
// lastIndexOf() searches for an element from the end of the array and returns its last matching index.

// let numbers = [10, 20, 30, 20, 40];

// console.log(numbers.indexOf(20));     // 1 search match is found then stop 
// console.log(numbers.lastIndexOf(20)); // 3 search from the last element

// Difference:
// - indexOf() → First matching position.
// - lastIndexOf() → Last matching position.


// let products =["laptop", "mouse", "keyword", "Monitor", "mouse" ]
// console.log(products.includes("keyboard"))//FALSE
// console.log(products.indexOf("mouse"))//1
// console.log(products.lastIndexOf("mouse"))//4
// console.log(products.includes("printer"))//false


//forEach()
// 1. What is forEach()?
// forEach() is an array method used to execute a function once for each element in an array.
// let products =["lapi", "mouse", "keyword"]

// products.forEach(function(product){
//     console.log(product)
// })
// lapi
// mouse
// keyword

// 2. Virtual Execution Flow
// Understand how JavaScript executes this code:
// 1. JavaScript starts forEach().
// 2. It takes the first element: "Laptop".
// 3. Passes it into the callback parameter product.
// 4. Executes console.log(product).
// 5. Repeats for "Mouse".
// 6. Repeats for "Keyboard".
// 7. Stops when all elements are processed.


// 5. Important Concept: forEach() with Index
// forEach() callback can receive three parameters:
// array.forEach(function(element, index, array) {
//     // Code
// });

// Parameter	Meaning
// element	Current element
// index	Current element's index
// array	Original array being processed

// let products =["lapi", "mouse", "keyword"]
// products.forEach(function(product, index){
//     console.log(index, product)
// })

// //Arrow function:
// product.forEach((product) => {
//     console.log(product);
// });

// let result = [10,20,30].forEach((num) => {
//     return num*2;
// });
// console.log(result)

// let products = ["laptop", "mouse", "keyboard", "monitor"]
// products.forEach((product, index) => {
//     // console.log("Product :",index, product)
//     console.log(`Product ${index}: ${product}`)

// })

//*********Important forEach() limitation
// Can we stop a forEach() loop using break?

// let products = ["laptop", "mouse", "keyboard", "monitor"]
// products.forEach((product) => {
//     if(product === "mouse"){
//         break;
//     }
//     console.log(product)
// });
// JavaScript throws a SyntaxError 
// because break cannot be used to terminate the outer forEach() iteration.


// let products = ["Laptop", "Mouse", "Keyboard"];
// for(let i=0; i< products.length; i++){
//     if(products[i] === "mouse"){
//         break;
//     }
//     console.log(products[i]);
// }

// JavaScript Arrays – map()
// Important for React.js
// map() is one of the most frequently used array methods in React development.

// What is map()?
// map() is used to transform every element of an array and create a new array containing the transformed values.

// Simple example:

// You have product prices:
// let prices = [100, 200, 300];


// You want to increase every price by ₹50.

// Instead of manually creating another array, use map().

// let prices = [100,200,300]

// let updatedprices = prices.map((price) => {
//     return price + 50;
// });
// console.log(updatedprices);//[ 150, 250, 350 ]

// console.log(prices);//[ 100, 200, 300 ]


// let products = ["laptop","mouse", "keyboard", "monitor"];
// products.forEach((product,index) =>{
//     console.log("product:", index, product)
// });

// let price =[100, 200, 300, 400]
// let updatePrice = price.map((price) => {
//     return price +50;
// });
// console.log(updatePrice)
// console.log(prices)

// let values = [10, 20, 30, 40]
// let updatedvalue = values.map((value) => {
//     return value + 50;
// });
// console.log(values)//[ 10, 20, 30, 40 ]
// console.log(updatedvalue)//[ 60, 70, 80, 90 ]

// let numbers = [2, 4, 6]
// let updatednumbers = numbers.map((num) => {
//     return num * 2;
// });
// console.log(updatednumbers);//[ 4, 8, 12 ]

// 6. map() with Index
// let products = ["lap","mouse","keyword"]
// let result = products.map((product, index) =>{
//     return`${index}:${product}`;
// });
// console.log(result);//[ '0:lap', '1:mouse', '2:keyword' ] 
 
// let number =[10,20,30]
// let result1 = number.map((num, index)=> {
//     return num + index;
// })
// console.log(result1)//[ 10, 21, 32 ]

// map() with Arrow Function – Implicit Return
// let number = [10,20,30];
// let result = number.map((num) => {
//     return num *2
// })
// let numbers = [10,20,30];
// let result1 = number.map(num => num*3 );
// let result = numbers.map(num => num * 2);
// console.log(result)//[ 20, 40, 60 ]

// let price =[500, 800, 1200, 1500];
// let updatedprice = price.map(value => value + 200)
// console.log(price)//[ 500, 800, 1200, 1500 ]
// console.log(updatedprice)//[ 700, 1000, 1400, 1700 ]

//map() with Objects
// let products = [
//     {name: "laptop", price:500},
//     {name:"mouse", price:800},
//     {name:"keyword", price:1500}
// ];

// let productnames=products.map(product => product.name);
// console.log(productnames)//[ 'laptop', 'mouse', 'keyword' ]

//Practical Task – Student Management Application
// let students =[
//     {name:"sayali", mark:85},
//     {name:"sakshi", mark:90},
//     {name:"priya", mark:78},
//     {name:"amit",mark:95}
// ]
// let studentsNames = students.map(students => students.name)
// console.log(students)
// //[
//  // { name: 'sayali', mark: 85 },
//  // {name: 'sakshi', mark: 90 },
//  // { name: 'priya', mark: 78 },
//  // { name: 'amit', mark: 95 }
// ]
// console.log(studentsNames)[ 'sayali', 'sakshi', 'priya', 'amit' ]

// let number =[10,20,30]
// let result =number.map((num) =>{
//     num*2;
// });
// console.log(result);//[ undefined, undefined, undefined ]

//map() Final Practical – E-commerce Application
// Use map() to create a new array containing product objects with:
// - Original name
// - Original price
// - New discountPrice (₹100 less than original price)

// let products =[
//     {name:"laptop", price:50000},
//     {name:"mouse", price:800},
//     {name:"keyboard", price:1500}
// ];
// let discountprices = products.map(products => products.price - 100)
// let originalnames = products.map(products => products.name)
// let originalprice = products.map(products => products.price)
// console.log(`name : ${originalnames} , price: ${originalprice}, discountPrice: ${discountprices}`)

// revies example 
// let products = [
//     { name: "laptop", price: 50000 },
//     { name: "mouse", price: 800 },
//     { name: "keyboard", price: 1500 }
// ];
// let updatedproducts = products.map((product) => {
//     return{
//         name:product.name,
//         price:product.price,
//         discountPrice:product.price
//     }
// })
// console.log(updatedproducts)
// console.log(products)

// let products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mouse", price: 800 }
// ];

// let result = products.map(product => ({
//     name: product.name,
//     price: product.price * 2
// }));

// console.log(result);

// //1. What is filter()?
// filter() is an array method used to select specific elements from an array based on a condition.
//let result = array.filter((element) => {
//     return condition;
// });

// - element – current array element.
// - condition – must return true or false.
// - true – element is included in the new array.
// - false – element is excluded.

// let prices = [500, 1200, 800, 2500, 1500]

// let expensiveproduct =prices.filter((price) =>{
//    return price=>1000;
// })
// console.log(expensiveproducts);

// Important difference:
// Method	Purpose	Return
// forEach()	Performs an action on each element	undefined
// map()	Transforms each element	New array
// filter()	Selects elements using a condition	New array

// let numbers = [10, 20, 30, 40, 50]
// let result = numbers.filter(num => num>25)
// console.log(result)//[30, 40, 50]
// console.log(numbers)

// let  numbers =[1, 2, 3]
// let result = numbers.filter(num => num>10)
// console.log(result) //[] (empty array)

//Developer Coding Task – Product Filtering
// Scenario: You are developing an e-commerce website. You need to display products whose prices are greater than ₹1,000.

// Your task:
// 1. Create an array named products.
// 2. Store these prices: 500, 1500, 800, 2500, 1200.
// 3. Use filter() to select prices greater than 1000.
// 4. Store the result in filteredProducts.
// 5. Print both arrays using console.log().
// [1500, 2500, 1200]
// [500, 1500, 800, 2500, 1200]

// let products =[500, 1500, 800, 2500, 1200]
// let filteredProducts = products.filter(price => price > 1000)
// console.log(filteredProducts)//[ 1500, 2500, 1200 ]
// console.log(products)//[ 500, 1500, 800, 2500, 1200 ]

// filter() with Objects
// let products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mouse", price: 800 },
//     { name: "Keyboard", price: 1500 }
// ]
// let result = products.filter(product => product.price >1000)
// console.log(result)

// - map() → Transforms every element and returns a new array.
// - filter() → Selects elements based on a condition and returns a new array.

// let prices = [500, 1000, 1500, 2000]
// //map
// let updatedprices =prices.map(price => price + 100)

// //filter
// let expensiveprices = prices.filter( price=> price > 1000);
// console.log(updatedprices)//[ 600, 1100, 1600, 2100 ]
// console.log(expensiveprices)//[ 1500, 2000 ]

// let prices = [500, 1500, 3000, 6000, 4500];
//  let result = prices.filter(price => price > 1000 &&  price < 5000);
//  console.log(result);

 //filter() with OR (||) when either condition can be true.
// let prices = [200, 800, 1500, 2500, 3000];
// let result = prices.filter(price => price < 500 || price > 2000)
// console.log(result)//[ 200, 2500, 3000 ]


// let number =[5, 10, 15, 20, 25]
// let result = number.filter(num => num <10 || num > 20)
// console.log("Numbers is greater than 20 and less than 10 ", result) 
// console.log("ORIGINAL Array",number)

// - 5 → true → Included
// - 10 → false → Excluded
// - 15 → false → Excluded
// - 20 → false → Excluded
// - 25 → true → Included

// Remember:
// - && → Both conditions must be true.
// - || → At least one condition must be true.

// let products = [
//     { name: "Laptop", price: 50000, available: true },
//     { name: "Mouse", price: 800, available: true },
//     { name: "Keyboard", price: 1500, available: false },
//     { name: "Monitor", price: 4000, available: true },
//     { name: "Printer", price: 6000, available: true }
// ];

// let availableproduct = products.filter(products => products.available === true && products.price <5000)
// console.log(availableproduct)//[ { name: 'Mouse', price: 800, available: true },
//                            // { name: 'Monitor', price: 4000, available: true }]

// Important: The callback doesn't have to return a literal Boolean. JavaScript evaluates the returned value as truthy or falsy.

// let numbers = [10, 20, 30];

// let result = numbers.filter(num => {
//     num > 15;
// });

// console.log(result);//[]

// Syntax	Behaviour
// num => num > 15	Implicit return
// num => { return num > 15; }	Explicit return
// num => { num > 15; }	No return – incorrect for filtering

// let numbers = [10, 20, 30];

// let result = numbers.filter(num => true);

// console.log(result);

//*****JavaScript Arrays – reduce()***************** */
//1. What is reduce()?
// reduce() is an array method used to process all array elements and combine them into one final value.
// Real-world examples:
// - Shopping cart → Total bill
// - Student marks → Total marks
// - Sales report → Total revenue
// - Expenses → Total expenses

// array.reduce((accumulator, currentValue) => {
//     return accumulator + currentValue;
// }, initialValue);
// Parameter	Meaning
// accumulator	Stores the result calculated so far
// currentValue	Current element being processed
// initialValue	Starting value of accumulator

// let prices = [100, 200, 300, 400];

// let total = prices.reduce((accumulator, currentValue) => {
//     return accumulator + currentValue;
// }, 0);

// console.log(total);


// let price =[10,20,30];
// let result = price.reduce((acc,curr) => {
//     return acc+curr;
// },0);
// console.log(price)
// Important: The returned value becomes the accumulator for the next iteration.
//What will happen if we don't provide an initial value?
// let numbers = [10, 20, 30]
//  let result = numbers.reduce((acc,curr) => {
//     return acc+ curr;
//  })
// console.log(result);


// let numbers = []
//  let result = numbers.reduce((acc,curr) => {
//     return acc+ curr;
//  })
// console.log(result);//TypeError: Reduce of empty array with no initial value

//*******************Important interview point:*************************************
// Situation	Behaviour
// Empty array + no initial value	TypeError
// Empty array + initial value 0	Returns 0
// Non-empty array + no initial value	First element becomes accumulator

//Important: reduce() with an arrow function
// let cartprices = [500, 800, 1200]
// let total = cartprices.reduce((acc,price) => acc+price ,10)
// console.log(total)

//Practical task – Shopping Cart Total
// let cart = [
//     { name: "Laptop", price: 50000, quantity: 1 },
//     { name: "Mouse", price: 800, quantity: 2 },
//     { name: "Keyboard", price: 1500, quantity: 1 }
// ];

// let total = cart.reduce((acc, product) => {
//     return acc + (product.price * product.quantity);
// }, 0);

// console.log(total);
// 3. Virtual execution flow
// Product	Calculation	Accumulator
// Initial	—	0
// Laptop	0 + (50,000 × 1)	50,000
// Mouse	50,000 + (800 × 2)	51,600
// Keyboard	51,600 + (1,500 × 1)	53,100

// find()
// find() returns the first element that satisfies a condition.
// let prices = [500, 800, 1500, 2000];

// let result = prices.find(price => price > 1000);

// console.log(result);//1500
// find() vs filter()
// find()	filter()
// Returns first matching element	Returns all matching elements
// Returns one element	Returns a new array
// No match → undefined	No match → []

// findIndex()
// findIndex() returns the index of the first matching element.
// let prices = [500, 800, 1500, 2000];

// let result = prices.findIndex(price => price > 1000);

// console.log(result); // 2
// Remember:
// - find() → returns element.
// - findIndex() → returns index.
// - No match → -1 for findIndex().

// some()
// some() checks whether at least one element satisfies a condition.
// - At least one match → true
// - No match → false
// let prices = [500, 800, 1500, 2000];

// let result = prices.some(price => price > 1800);

// console.log(result); // true

// let marks = [40, 50, 60, 70];

// let result = marks.some(mark => mark > 80);

// console.log(result);//false

// every()
// every() checks whether all elements satisfy a condition.
// - All match → true
// - Even one fails → false

// let marks = [85, 90, 80, 95];

// let result = marks.every(mark => mark >= 35);

// console.log(result); // true

// let ages = [22, 25, 30, 17];

// let result = ages.every(age => age >= 18);

// console.log(result);

// Quick revision
// Method	Purpose	Returns
// find()	First matching element	Element / undefined
// findIndex()	Index of first match	Index / -1
// some()	At least one matches	Boolean
// every()	All elements match	Boolean

//***********sort()********************************
// sort() sorts array elements and modifies the original array.*********************** */

// let products = ["Mouse", "Laptop" , "Keyboard"]
// products.sort();
// console.log(products)//[ 'Keyboard', 'Laptop', 'Mouse' ]

// 2. Sorting numbers – Important!
// By default, sort() compares values as strings. For numbers, use a comparator.

// Ascending order:
// let prices =[500, 100,1000, 50]
// prices.sort((a,b) => a - b);
// console.log(prices)//[ 50, 100, 500, 1000 ]

// let prices =[500, 100, 1000, 50]
// prices.sort((a,b) => b -a )
// console.log(prices)//[ 1000, 500, 100, 50 ]

// One important developer concept: sort() mutates the original array.
// If you want to preserve the original array, use:
// let prices = [500, 100, 1000, 50]
// let sortPrices = [...prices].sort((a,b) => a-b)
// console.log(sortPrices)
// console.log()
// [...prices] creates a shallow copy before sorting.

// Real Developer Scenario – Array of Objects
// Imagine an e-commerce application storing products:
// Developer task: Find the first product that is out of stock.
// Use find().

// let products = [
//     { id: 1, name: "Laptop", price: 50000, stock: 5 },
//     { id: 2, name: "Mouse", price: 800, stock: 0 },
//     { id: 3, name: "Keyboard", price: 1500, stock: 10 },
//     { id: 4, name: "Monitor", price: 12000, stock: 3 }
// ];
// let unavailableproduct = products.find((product) => product.stock === 0)
// console.log(unavailableproduct)//{ id: 2, name: 'Mouse', price: 800, stock: 0 }

//*****************Which method should you use?*************************//
// Requirement	                                          Method	        Result
// Find the first out-of-stock product	                  find()	    One object
// Find all out-of-stock products	                      filter()	    Array of objects
// Check whether at least one product is out of stock	  some()	    true / false
// Check whether every product is out of stock	          every()	    true / false
// Find the index of the first out-of-stock product	      findIndex()	Index number


// Remember this developer rule:
// - One matching object → find()
// - All matching objects → filter()
// - Only yes/no answer → some()

//Practical: E-commerce Product Listing
//Requirement: Display available products only, show their name and price, and sort them by price (lowest to highest).

// let products = [
//     { id: 1, name: "Laptop", price: 50000, stock: 5 },
//     { id: 2, name: "Mouse", price: 800, stock: 0 },
//     { id: 3, name: "Keyboard", price: 1500, stock: 10 },
//     { id: 4, name: "Monitor", price: 12000, stock: 3 }
// ];
// let result = products
//    .filter( product => product.stock > 0 )
//    .map(product => ({
//     name:product.name,
//     price:product.price
//    }))
//    .sort((a,b) => a.price-b.price)
// console.log(result)

// [
//     { name: "Keyboard", price: 1500 },
//     { name: "Monitor", price: 12000 },
//     { name: "Laptop", price: 50000 }
// ]

// 4. Virtual execution flow
// Stage	Result
// Original array	4 products
// filter()	3 available products
// map()	3 objects with name and price
// sort()	Sorted by ascending price

// Important developer rule: Each chained method receives the result returned by the previous method.

// Question 1: Which method returns a new array containing only products whose price is greater than ₹1,000?
// filter()

// let numbers = [10, 20, 30, 40];
// let result = numbers.map(num => num / 10);
// console.log(result);//[1, 2, 3, 4]


// let numbers = [5, 10, 15];
// let result = numbers.reduce((acc, curr) => {
//     return acc + curr;
// }, 0);
// console.log(result);//30

// Which method returns the first product with a price greater than ₹1,000?
// let products = [
//     { name: "Mouse", price: 800 },
//     { name: "Keyboard", price: 1500 },
//     { name: "Monitor", price: 12000 }
// ];
// find()returns the first matching product object.

// let numbers = [10, 20, 30, 40];

// let result = numbers.findIndex(num => num > 25);

// console.log(result);//2

// What will some() return?
// let products = [
//     { name: "Laptop", stock: 5 },
//     { name: "Mouse", stock: 0 },
//     { name: "Keyboard", stock: 10 }
// ];

// let result = products.some(product => product.stock === 0);

// console.log(result);//true


// What will every() return?
// let marks = [75, 85, 90, 30];

// let result = marks.every(mark => mark >= 35);

// console.log(result);

// let marks = [75, 85, 90, 30];

// let result = marks.every(mark => mark >= 35);

// console.log(result);//false

// let prices = [500, 100, 1000, 50];

// prices.sort((a, b) => b - a);

// console.log(prices);//[1000, 500, 100, 50]

// Array Mutation
// Which statement is correct?
// let numbers = [10, 20, 30];

// let result = numbers.slice(1, 3);

// Which array method adds a new element at the end of an array?
// push() adds a new element at the end of an array.


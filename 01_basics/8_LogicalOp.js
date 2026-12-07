//Lesson 3: JavaScript Logical Operators
// | Operator | Name | Meaning |
// |---|---|---|
// | && | AND | Both conditions must be true |
// | || | OR | At least one condition must be true |
// | ! | NOT | Reverses the Boolean result |

// let age=25
// let haslicense = true
// console.log(age >= 18 && haslicense === true)//

// A user must enter both a valid email and a correct password.

// let email = "user@gmail.com"
// let password = "heloo1234";

// let validemail = email === "user@gmail.com"
// let validpassword = password === "heloo1234";

// let loginsuccess = validemail && validpassword;
// console.log("Login successful:",loginsuccess);

//2. OR operator (||)
// let isadmin = false;
// let ismanger = true;
// console.log(isadmin || ismanger)//true

//A customer receives a discount if they are a premium member OR their order is above ₹5,000.
// let ispremiummember = false
// let orderamount = 6500;
// let discounteligible = ispremiummember || orderamount > 5000 ;
// console.log(discounteligible);//true
 
//3. NOT operator (!)
// let isloggin = false;
// console.log(!isloggin)//true

//
// let islogin = false
// if(!islogin){
//     console.log("please login");
// }


// console.log(false && "Heloo")//false
// console.log(11 && "sayali")//sayali
// console.log( "heloo" || 22)//heloo

// A customer can place an order only if:
// - They are logged in.
// - Their cart is not empty.
// - Their account is not blocked.

// let isLoggedIn = true;
// let cartItems = 3;
// let isBlocked = false;

// let canPlaceOrder =
//     isLoggedIn && cartItems > 0 && !isBlocked;

// console.log(canPlaceOrder);


// console.log(Boolean(0));          // false
// console.log(Boolean(100));        // true
// console.log(Boolean(""));         // false
// console.log(Boolean("Hello"));    // true
// console.log(Boolean([]));         // true
// console.log(Boolean({}));         // true

//Login validation
// let email = "saya@gmail.com"
// let password = ""

// if (email && password){
//     console.log("login successful")
// }else{
//         console.log("Please enter email and password")
// }

//Example 2: API response handling
// let user ={
//     name: "sayali",
//     email: "sayali@gamil.com"
// };
// if(user){
//     console.log("User data available");//User data available
// }else{
//     console.log("user not found");
// }

// let username = "sayali";
// console.log(Boolean(username))
// console.log(!!username)
// First ! converts the value to its opposite Boolean.
// Second ! reverses it again.
// Final result is true.

// Important comparison: && vs ||
// | Operator | When does it stop? | What does it return? |
// |---|---|---|
// | && | First falsy value | First falsy value, or last operand |
// | || | First truthy value | First truthy value, or last operand |

// Remember:
// - && keeps going until it finds a falsy value.
// - || keeps going until it finds a truthy value.

// let username =""
// let displayName = username || "Guest";
// console.log( displayName);//Guest

// username is an empty string.
// Empty strings are falsy.
// || checks the next operand.
// "Guest" is truthy.
// It returns "Guest".

// && both condition are true then return true [check 1st condition is false the take ]
// || at least one condition is true  return true

//JavaScript Operators – Nullish Coalescing Operator (??)
//The Nullish Coalescing Operator provides a default value only when the left-side value is null or undefined.

// let uesrname = null;
// let result = uesrname ?? "Guest";
// console.log(result)

// let price = 0;
// console.log(price || 100); //100
// console.log(price ?? 100);//price ?? 100 ,0 is not nullish

//Imagine an e-commerce application. A product is free, so its price is ₹0.
// let ProductPrice = 0;
// let finalPrice = ProductPrice ?? 500;
// console.log(finalPrice);// 0 -We want to preserve the valid price of zero instead of replacing it with ₹500.

//********Optional Chaining (?.) ************************
//allows us to safely access object properties without getting an error when a property before ?. is null or undefined.

// let user = null;
// console.log(user.name);//Cannot read properties of null (reading 'name')
// Why? Because user is null, so JavaScript cannot access name.

//With Optional Chaining
//  let user = null;
// console.log(user?.name);//undefined
// JavaScript checks user.
// user is null.
// It stops accessing the property.
// It returns undefined instead of throwing an error.

// let user ={
//     name:"sayali",
//     address:null
// }
// console.log(user?.name)
// console.log(user?.address)//null
// console.log(user?.address?.city)//undefined

// Where do developers use ?.?
// Syntax	Purpose
// user?.name	Safely access a property
// user?.address?.city	Access nested properties
// user?.getName?.()	Safely call an optional method
// users?.[0]	Safely access an array element



// ***************Next: Ternary Operator (? :)*************
// Where do deThe ternary operator is a shorter way to write an if...else condition.

// let age = 20;
// let result = age >= 18 ?"Eligible" : "Not Eligible";
// console.log(result);

// let mark =45;
// let result = mark >= 50 ? "Pass" : "Fail";
// console.log(result)

//Increment and Decrement Operators (++, --)
// let count = 5
// count++;
// console.log(count)

// let count = 5
// count--;
// console.log(count)

// Important interview concept: Pre-increment vs Post-increment
//Post-increment (value++)
// let a = 5;
// console.log(a++)//5
// console.log(a)//6

//Pre-increment (++value)
// let a = 5;
// console.log(++a)//6
// console.log(a)//6

// let x=10
// console.log(x++)//10
// console.log(++x)//12

//******************Operator Precedence.****************
// Operator precedence determines which operator JavaScript executes first when an expression contains multiple operators.
//Letter	Full Form	Meaning
// B	Brackets	( )
// O	Orders	Powers, roots (e.g. \(2^3\))
// D	Division	/
// M	Multiplication	*
// A	Addition	+
// S	Subtraction	-

// | Priority | Operators | Meaning |
// |---|---|---|
// | 1 | () | Grouping |
// | 2 | ++, --, ! | Increment, decrement, NOT |
// | 3 | ** | Exponentiation |
// | 4 | *, /, % | Multiplication, division, remainder |
// | 5 | +, - | Addition, subtraction |
// | 6 | <, >, <=, >= | Comparison |
// | 7 | ===, !== | Equality |
// | 8 | && | Logical AND |
// | 9 | ||, ?? | Logical OR, nullish coalescing |
// | 10 | ?: | Ternary |
// | 11 | =, +=, -= | Assignment |

// let result = 5 + 10 * 2 - 4;

// console.log(result);//21

// revesion
// let a=10;

// console.log(a++)//*10 ------ 11
// console.log(++a)//11+1=12*

// let b=10
// console.log(b--)//*10 -----9
// console.log(--b)//9-1 =8*



// let isAdmin = false;
// let isManager = true;
// let isLoggedIn = false;

// console.log(isAdmin || isManager && isLoggedIn);

// let isLoggedIn = true;
// let isBlocked = false;
// let cartTotal = 600;

// console.log(isLoggedIn && !isBlocked && cartTotal >= 500);//true


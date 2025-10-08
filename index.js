/*
                  ===========================================
                  |          Arrow Functions in JavaScript  |
                  ===========================================

*/

//If the function body contains a single expression, you can omit the {} and return keyword.
//Example:
const add = (a, b) => console.log(a+b);
add(3,5)

//For single-line expressions, the result is returned automatically.
//Example:
const square = x => x * x;
console.log(square(4));


// arrow function can use as a call back function
//Example:
const nums=[1,2,3,4,5,6]
const evens=nums.map(num=>num%2==0)
console.log(evens)

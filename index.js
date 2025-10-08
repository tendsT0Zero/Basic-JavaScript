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


/*
                  ===========================================
                  |          Rest and Spread Operator       |
                  ===========================================

*/

/*
    The Rest operator collects multiple elements into a single array or object. 
    It is primarily used in function parameters and destructuring.
*/

const sum = (...args) => {
    return args.reduce((acc, val) => acc + val, 0);
};
const createTeam=(teamName,captainName,...mermbers)=>{
    return{
        name:teamName,
        captain:captainName,
        members:mermbers
    }
}
console.log(createTeam("Warriors","Alice","Bob","Charlie","David"))
console.log(createTeam("Champions","Eve","Frank","Grace","Heidi","Ivan","Judy"))

const multiplier=(multiplier,...numbers)=>{
    return numbers.map(num => num*multiplier )
}
console.log(multiplier(3,1,2,3,4,5))
console.log(multiplier(2,1,2,3,4,5,6,7,8,9,10))
// Benefit:
/*
        a function is not dependent on how parameter it is accepting.
        a same function is accepting different number of parameter with rest operator.
        Magic!!
*/
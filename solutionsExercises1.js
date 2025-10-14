// ==============================
// JAVASCRIPT OCTOBER EXERCISES SOLUTIONS
// ==============================

// ------------------------------
// CONDITIONALS
// ------------------------------

console.log("Exercise 1: simple if");
function isSeniorAdult(age) {
    return age > 65;
}

console.log(isSeniorAdult(70)); // true
console.log(isSeniorAdult(50)); // false

console.log("\nExercise 2: if-else");
function checkTemperature(temp) {
    return temp >= 30 ? 'Hot' : 'Cold';
}

console.log(checkTemperature(32)); // 'Hot'
console.log(checkTemperature(20)); // 'Cold'

console.log("\nExercise 3: if-else if");
function classifyAge(age) {
    if (age <= 12) return 'Child';
    else if (age <= 17) return 'Teen';
    else if (age <= 64) return 'Adult';
    else return 'Senior';
}

console.log(classifyAge(10)); // 'Child'
console.log(classifyAge(15)); // 'Teen'
console.log(classifyAge(30)); // 'Adult'
console.log(classifyAge(70)); // 'Senior'

console.log("\nExercise 4: switch");
function getColor(num) {
    switch(num){
        case 1: return 'Red';
        case 2: return 'Green';
        case 3: return 'Blue';
        default: return 'Unknown color';
    }
}

console.log(getColor(1)); // 'Red'
console.log(getColor(3)); // 'Blue'
console.log(getColor(5)); // 'Unknown color'

console.log("\nExercise 5: ternary");
function isPositive(num) {
    return num >= 0 ? 'Positive' : 'Negative';
}

console.log(isPositive(5));  // 'Positive'
console.log(isPositive(-3)); // 'Negative'

console.log("\nExercise 6: combined conditionals");
function canVote(age, nationality) {
    return age >= 18 && nationality === 'yes';
}

console.log(canVote(20, 'yes'));  // true
console.log(canVote(16, 'yes'));  // false
console.log(canVote(25, 'no'));   // false

// ------------------------------
// LOOPS
// ------------------------------

console.log("\nExercise 7: for loop");
function printEvens() {
    for(let i=2; i<=20; i+=2){
        console.log(i);
    }
}

printEvens();

console.log("\nExercise 8: for loop (sum)");
function sumEvens(n) {
    let sum = 0;
    for(let i=2; i<=n; i+=2){
        sum += i;
    }
    return sum;
}

console.log(sumEvens(10)); // 30

console.log("\nExercise 9: while loop");
function countOdds(n) {
    let i = 1;
    while(i <= n){
        console.log(i);
        i += 2;
    }
}

countOdds(10);

console.log("\nExercise 10: do-while loop");
function askPassword(attempts) {
    let i = 0;
    let found = false;
    do {
        console.log(`Attempt ${i+1}: ${attempts[i]}`);
        if(attempts[i]==='admin') found = true;
        i++;
    } while(!found && i<attempts.length);
    console.log('Correct password!');
}

const attempts = ['1234','qwerty','admin'];
askPassword(attempts);

console.log("\nExercise 11: for loop (array)");
function multiplyArray(arr) {
    return arr.reduce((acc,val)=> acc*val, 1);
}

console.log(multiplyArray([1,2,3,4])); // 24

console.log("\nExercise 12: while loop (factorial)");
function factorial(n) {
    let res = 1;
    while(n>1){
        res *= n;
        n--;
    }
    return res;
}

console.log(factorial(5)); // 120

// ------------------------------
// forEach and map
// ------------------------------

console.log("\nExercise 13: basic forEach");
const numbers = [1,2,3,4,5];
numbers.forEach(n => console.log(n*n));

console.log("\nExercise 14: forEach with index");
const names = ['Ana','John','Mary'];
names.forEach((name,i)=>console.log(`Name at index ${i}: ${name}`));

console.log("\nExercise 15: forEach with objects");
const employees = [
    {name:'Luis', salary:1200},
    {name:'Eva', salary:1500}
];
employees.forEach(e => console.log(`${e.name} earns ${e.salary} euros`));

console.log("\nExercise 16: basic map");
const cubes = numbers.map(n => n**3);
console.log(cubes);

console.log("\nExercise 17: map with strings");
const words = ['hello','world','js'];
const uppercaseWords = words.map(w => w.toUpperCase());
console.log(uppercaseWords);

console.log("\nExercise 18: map with objects");
const salaries = employees.map(e => e.salary);
console.log(salaries);

console.log("\nExercise 19: map + forEach combination");
let total = 0;
salaries.forEach(s => total += s);
console.log("Salaries are:", salaries);
console.log("The total sum of salaries is:", total);

// ------------------------------
// FUNCTIONS
// ------------------------------

console.log("\nExercise 20: function types");
function subtract(a,b){ return a-b; }
const modulo = function(a,b){ return a%b; }

console.log(subtract(10,3));
console.log(modulo(10,3));

console.log("\nExercise 21: methods");
const bank = {
    balance: 1000,
    deposit(amount){ this.balance += amount; return this.balance; },
    withdraw(amount){ this.balance -= amount; return this.balance; },
    checkBalance(){ return this.balance; }
};

console.log(bank.deposit(500));
console.log(bank.withdraw(200));
console.log(bank.checkBalance());

console.log("\nExercise 22: default parameters");
function multiplyBy(n,factor=2){ return n*factor; }
console.log(multiplyBy(5));
console.log(multiplyBy(5,3));

console.log("\nExercise 23: functions returning values");
function isMultipleOf5(n){ return n%5===0; }
console.log(isMultipleOf5(10));
console.log(isMultipleOf5(7));

console.log("\nExercise 24: arrow functions");
const addTwo = n => n+2;
console.log(addTwo(5));

console.log("\nExercise 25: functions as arguments");
function applyAdvancedOperation(a,b,func){ return func(a,b); }
function multiply(a,b){ return a*b; }
console.log(applyAdvancedOperation(3,4,multiply));

console.log("\nExercise 26: simple closure");
function idGenerator(){
    let id = 0;
    return function(){ id++; return id; }
}
const newID = idGenerator();
console.log(newID());
console.log(newID());
console.log(newID());

console.log("\nExercise 27: closure with initial value");
function counterFrom(start=5){
    let c = start;
    return function(){ c++; return c; }
}
const countFrom5 = counterFrom();
console.log(countFrom5());
console.log(countFrom5());

// ------------------------------
// COMBINED EXERCISES
// ------------------------------

console.log("\nExercise 28: conditional + loop");
function printMultiples(n,limit){
    for(let i=n;i<=limit;i+=n){
        console.log(i);
    }
}
printMultiples(3,15);

console.log("\nExercise 29: array + conditional");
function filterEvens(arr){
    return arr.filter(n=>n%2===0);
}
console.log(filterEvens([1,2,3,4,5,6]));

console.log("\nExercise 30: object + map + function");
const group = [
    {name:'Ana', age:25},
    {name:'Luis', age:30},
    {name:'Eva', age:30}
];
function averageAge(arr){
    const total = arr.reduce((acc,p)=> acc+p.age,0);
    return total/arr.length;
}
console.log(averageAge(group));

// ----------Data Types---------

name= "Tony Stark" // String
age = 24 // number
price = 99.99 // number
/*
console.log("Full Name: "+name);
console.log("Price: "+price);
console.log("Age: "+age);
*/

p = null // Null
q = undefined // Undefined
/*
console.log(x);
console.log(y);
*/

isFollow = false; // Boolean
//console.log(isFollow);

name = 25 // already existing var can be changed
//console.log(name)

/* Naming Convention
variable names are case sensitive
only letter or _ or $ should be 1st letter
reserved words cannot be var names
*/

//------------------------------------------------------------------

 /* 
 => Variable defining
  let, const & var

 var: var can be re-declared and updated. globadl scope
 let: var cannot be re-declared but can be updated. block scope
 const: var cannot be re-declared or updated. block scope
 */

 let fullName = "tony stark";
 //console.log(fullName);

// let fullName = 20 cannot be re-declared
//fullName = 20 can be updated
//console.log(fullName);

const pi = 3.14
// const cannot be redeclared or updated

//let a;   cane be declared without intializing
//console.log(a);  o/p is undefined

//const b;    cannot leave it uninitialized
//console.log(b); o/p: error

//------------------------------------------------------------------
/* 
=> block space of let only valid inside { }

{
let a = 10;
console.log(a); o/p: 10
}

{
let a = 20
console.log(a); o/p: 20
}
*/

//------------------------------------------------------------------

/*
=> Data Types in JS

-> Primitive types: 
Number, string, Boolean, Undefined, Null, BigInt, Symbol (primitive 7 types)

-> Non-Primitive:
objects (collection of Values) : arrays, fuctions
ex: student name string
            age  number
            marks number
            isPass boolean 
        
    let student = {
        name: "Rahul Kumar",
        age: 20,
        cgpa: 8.2,
        isPass: true
           |      |
          key    value 
    }

-> typeof(var_name);
-> typeof var_name for knowing type of variable
*/

let x = BigInt("123");  //op: 123n
let y = Symbol("hello!"); // op: Symbol(hello!)

const student = {
        name: "Rahul Kumar",
        age: 20, 
        cgpa: 8.2,
        isPass: true
    }

//console.log(student);
//console.log(student.age);
//console.log(student["age"]);

// student["age"] = student["age"] + 1;  to increase value of age
// student["name"] = "Akshay Polishetty";

//typeof student["name"] op: string
//typeof student["age"] op: number
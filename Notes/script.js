                                                         //Js-Basics
                                                         //01.let.js

//declaration
//not defined vs undefined
//initialization
//variable naming convention
//activity
//declaration and initialization
//declartion and initialization of multiple variables together
//update the value


//what is a variable and why do we need it??
//declaration //creating a variable

let place;
let name;

//declare
//initialize

//undefined is the output when variable is declared but not initialized
//not defined is an error when you do not  declare the variable at all

place = "Hyderabad";
name = "Noorjaha";

//variable naming convention

//use camel case //myPlace //myAge
//keep them intuitive to the value they represent;
let x = 175;
let height = 175;
//do not use keywords
//always start your variable with a alphabet. You may use _,$,numbers. Ideally sticky to alphaet ad numbers
//variables are case sensitive

//myName is not equal to myname;


//declare and initialize at the same time
let college = "GDC-Begumpet"
//multiple variables at once

let color=Pink, truck=Marti;

//update a variable
height=190;

                                                 //02.var.js
//declaration and initializtion of VAR
//redeclaration of VAR

//var allows you to redeclare variables

//do not use VAR, always use let                                                 

                                        //03.const.js

//declare and initialize
//can't reassign

//const is used to store variable values which do not hve to change
//you have to declare and initialize at the same time;
const pi = 3.14;

                                     //04.variableTypes.js

 //number, string, boolean, object, array, null, undefined, bigInt, symbol
//typeof
//activity

let myName= "Noorjaha"; //string

let height = 175; //number 

//console.log(typeof(myName));

//data types
//string
//number 
//boolean //true or //false

let isLoggedIn = "true"; 

//console.log(typeof(isLoggedIn));

let isLoggedOut = false;

//console.log(typeof(isLoggedOut))

//arrays

//what is an arry??? //arrays are lists of similar data

let names = ["Noorjaha","Neeraja","prasanna","suha"]
let reviews = [2,5,4.5,3,2]

//objects

let dog = {breed:"labrador",color:"white",name:"Laika",age:11};
let review = {name:"Prabhavati",rating:"5",title:"Best supplements",comment:"good"};


//activity;

//what is wrong with each line below??

let name = Hyderabad;  //quotation marks
let bioAge = "35"; //don't use quotes
let isMarried = Yes; //true
let scores ="78, 82, 90"; //should be an array
let info = {city: Hyderabad, country: "Pakistan"}; //missing quotes

//null
let x = null;
//console.log(x);

//undefined
let z;
console.log(z); //undefined

//bigInt
let a = 1234759999999999999n;

//symbol

                                  //05.Type-conversion.js

 //implicit type conversion
//explicit type conversion
//difference

//let x = "4" + 5;
//console.log(x); //?? //45;


//what happened?? 
//number 5 is converted to string 5

//when you perform an operation, be it adddition, subraction, multiplicaon etc
//all the operands should be of same type
//when they are not the same type, behind the scenes, your JS is making a decison
//in this case, it had two options::
// convert 5 into string;
//convert 4 into number;

//here it is converting 5 into string;

let myName = "Noorjaha";
//console.log(myName);//Noorjaha
//My name is Noorjaha

//console.log("my name is "+myName);

//when you use * + * operator, your JS thinks you are trying to join things together which is "concatenate"


//hey, let me convert 5 into a string!! 
//taking a decision on its own
//implicit type conversion

let x = Number("4") + 5;
console.log(x) //

//explicit type conversion


///now can anyone explain the difference between implicit and explicit conversion??
// So, the main difference:
// - Implicit conversion: JavaScript decides how to convert behind the scenes
// - Explicit conversion: YOU tell JavaScript how to convert                                  

                                          //06.Type-Conversion-number.js
 //numbers conversion
//examples


let y = "5" * 2; 


//console.log(y); //10

//addition //convert all into strings if string is one of the operands
//any other operator //convert all into numbers



//console.log("10" - 3);  //7
//console.log("20" / 2);  //10
//console.log("6" * "2");  //12

//console.log("5" + 2);   // 52
let x = "5" + 2;
console.log('Value of x is: '+x); \\52
console.log('Lets add 5 to x: '+(5+x)); \\552


console.log(5+2); //7
console.log("5" - 2);   //3                                         

                                        //07.Activity-conversion.js

//Two activities


//Part 1: Predict the Output

console.log("4" + 3);    \\43
console.log("4" - 3);    \\1
console.log("6" * "2");  \\12
console.log(8 + "2");    \\82
console.log("10" / "2");   \\5
console.log("5" + "5");   \\55



//Part 2: Create Your Own

//Implicit coversion
//One where + results in string concatenation  \\console.log("14"+12);=1412
//One where -, *, or / results in a number     \\console.log("12"*2);=24

//Explicit conversion
//now use explicit conversion on your operands to get the same result as implicit conversion

console.log("4"+2); //42
console.log("4"-2); //2

console.log("4"+String(2)); //42
console.log(Number(4)-2); //2;                                        

                                        //08.class-revision.js

//implicit type conversion


//addition operator => string and number =>string conversion
console.log("4"+5); //45 

//4 is a string
//now 5 will also be treated as a string ///=> implicit type conversion

//explicit conversion

console.log(Number(4)+5); //9

//any other operator //string and number => number conversion
console.log("5"-4); //1 

console.log("52"+2+2); //5222
console.log(2+2+"52");  //452   

                                   //09.Arithmetic-operators.js


//what are operators
//arithmetic operatos
//binary operators examples
//activity
//unary operators
//activity


//arithmetic operations are used to perform simple math


/*
+
-
*
/
%
**
*/

//let's explore with code

let a = 5, b = 10;

/* console.log(a+b); //15
console.log(b-a); //5
console.log(b*a); //50
console.log(b/a); //2
console.log(b%a); //0
console.log(b**a) //100000 */


//activity

/* console.log("5"-2); //3
console.log("5"+2); //52 */


//we also have something called unary operators which perform operations on a single operand

//increment means it will increment the value by 1 digit
//pre increment //addition happens before the value is used
//post increment //addition happens after the value is used

// 1. Post-Increment (x++)
// The value is used first, then incremented.
// Common when you want to use the current value before increasing it.
// let x = 5;
// let y = x++;  // y = 5, x becomes 6

// 2. Pre-Increment (++x)
// The value is incremented first, then used.
// Common when you want to update the value before using it.

// let x = 5;
// let y = ++x;  // x becomes 6, y = 6

let x = 5;
/* console.log(++x); //6
console.log(x++); //6
console.log(x); //7 */


//activity

//what will be result of below statement
 let y = 5;
console.log(y++ + ++y);  //5+7 //12;

//y++ //5
//y //6
//++y //++6 //7
                                       //10.Assignment-operator.js

//what are assignment operators
//examples
//activity - 2

//assignment operators are used to assign and update the value of variables


let x = 10;

/* console.log(x+=5); //x= x+5; 15  
console.log(x-=5); //x = x -5;//15-5  //10
console.log(x*=5) ; //x = x*5; //10*5 //50
console.log(x/=5); //x= x/5; //50/5 //10
console.log(x**=5); //x = x**5; //10 power 5 //100000
console.log(x%=5); //x = x%5; //100000/5 //0 */


//Activity1

let y = 10

//console.log(y / 5) ; //10/5 //2
console.log(y /= 5); //y = y/5 // y = 2;
console.log(y);  //2


//activity 2

//What’s the difference between a += b and a =+ b?

//increment value of a = b;
//a is equal to the increment value of 1;

let a = 10, b = 5; 

console.log(a+=b); //a=a+b //a=10+5 //a=15
//15

console.log(a-=b); //a=a-b //a=15-5 //a=10
//10


console.log(a=+b); //a=+b //a=+5 //5                                       

                            //11.Comparison-operator.js

//what are comparison operators??
//examples
//activity 3
//intro to NaN - what is NaN, Number("hello")

//it will compare values and gives the result as true or false

/*
= //assignment x=6; x value becomes 6 //we have assigned 6 to x
== //loose equality => let x = 6 //console.log(x==8)
===
>
>=
<
<=
!=
!==
*/

let x = 5;
//console.log(x==5); //loose equality
//console.log(x=="5"); //even though 5 here is a string, it will convert this string into a number 
//it will treat it x == 5; //true
//console.log(x==="5"); //false //here it will keep the data type as it is //won't convert string to number

//console.log(x != "5"); //it will turn string 5 into number 5
//is 5 not equal to 5?? false
//console.log(x !== "5")//it will not change the data type of string
//is number 5 not equal to string 5?? //true

/* console.log(x=10);//10
console.log(x==5); //false 

console.log(x!=5); //true
console.log(x>=5); //true
console.log(x<=5); //false
console.log(x<5); //false
console.log(x>5);   //true */


//console.log(x=="5");  
//console.log(x==="5"); 


//activity2 //
 let x=5;

//console.log(x>="5");  //true 
//do you think it is asking is number 5 greater than or equal to string 5??
//OR
//is it checking is number 5 greater than or equal to number 5?
//it is converting the data type from string 5 to number 5

//console.log(x<"5");  //false //5 < 5 



//activity 3

console.log(5>"hello"); //false //why??
//JS will try to convert "hello" from string to number
//it fails!!! 
//when JS tries to perform numerical operations on non numerical data, it results
//in the value NaN //Not a Number
//is 5 > NaN //anything compared with NaN is always false 

console.log(5<"hello"); //same thing repeats
//is 5 less than NaN //false

//so what exactly is NaN??
//NaN stands for not a number
//it is the result when JS tries to convert something to a number but fails
//it belongs to the number data type but its broken cousin

//let try with few examples

//console.log(Number("hello")); 
console.log(5-"hello");  //NaN 
//5 - NaN //NaN                            

                                      //12.Quiz-comparison.js
//guess the output
//ascii 

let a = 5;
//console.log(a == "5"); //true

let b = 5;
//console.log(b === "5"); //false //number 5 to string 5

let x = "10";  
let y = 10;
//console.log(x != y);  //false //number to number //is number 10 not equal to number 10
//console.log(x !== y);  //is string 10 not equal to number 10?? //true

let z = 10; 
//console.log(z = 5); //5 //not a comparison operator

console.log("12" > "2"); //false //
console.log("2">"12");//true
console.log("23">"22"); //true
//how do you know string 12 is not greater than string 2??
//string 2 is greater than string 12
//console.log(12>2); //true

//if we are comparing number and number, good, no complication
//if we are comparing string and number, it implicitly converts the string data type
//into number data type
//if we are comparing two strings, what will happen??
//will compare character by character
//the strings can be something like
//is "13" > "12"
//are "appeals" > "bananas"

console.log("bananas">"apples") //true

console.log("apple">"Banana"); //true //why??? //ascii

//127
//lower case alphabet
//upper case alphabet
//0 to 9
//special character
//a woulld have an ascii value
//A would also have an ascii value

//lexicographical comparison //when both are strings

/* console.log(5 < "6"); 
console.log("abc" < 5); 

let s = 5;
console.log(s != "5");   
console.log(s !== "5"); */

                                 //13.Logical-Operators.js

//what are logical operators
//we use them to make decisiions based on multiple conditions

//logical AND, OR , !

//logical AND 
//returns true only if both conditions are true

let age = 20;
console.log(age>=18 && age<=22); //true && true //true

console.log(true && false); //false
console.log(true && true); //true
console.log(false && false); //false
console.log(false && true); //false


//logical OR
//returns true if at least one condition is true;
let isAdmin = false;
let isOwner = true;
console.log(isAdmin || isOwner)  //true

console.log(true || false); //true
console.log(false || true); //true
console.log(false || false);//false
console.log( true || true);//true
 

//logical NOT
//reverses the value of a condition

let loggedIn = true;
console.log(!loggedIn); //false

                                     //14.Truthy-falsy-values.js

//JS doesn't require true or false to perform logical operations

//it treats some values as falsy and rest as truthy;
//falsy values are 
/*
""
NaN
undefined
false
0
null
*/

//rest are truthy

//for example what will be the result of below statement??

console.log(0&&20);  //falsy && truthy //falsy //0
console.log(""&&5);  //falsy && truthy //""
console.log(5&&20);//truthy && truthy //truthy //20
console.log(5&&7&&20); //truthy && truthy && truthy //truthy //20
console.log(10&&0&&30); //truthy && falsy //0


//activity

console.log(100 && 40 && undefined && 15); //undefined
console.log(100 && 40 && "" && 15); //""
console.log( undefined && null && NaN && "hello"); //undefined
console.log(5&&6&&7); //7

//OR

console.log("" || 0 || undefined || null || NaN || "hello"); //hello
console.log("" || "7"); //7


                                 //15.Bitwise.js

//bitwise AND, OR, XOR 
//Bitwise operators work on the binary representations of numbers (0s and 1s). Unlike logical operators (which return true/false), bitwise operators perform operations at the bit level.
//AND, OR, XOR truth tables 
//3 activities

console.log(true && true) //true
console.log(true || false) //true
console.log(10 && 5 ); //5
console.log(10 && 5 && 6); //6
//falsy values = ' ',false, null, 0, undefined

//console.log(10&5);
//console.log(10|5);

//truth table

//A B A&B
//1 1 1
//0 1 0
//0 0 0
//1 0 0

console.log(10 & 5);

//binary representation of 10 and 5

//64 32 16 8 4 2 1   
//0  0  0  1 0 1 0 = 10
//0  0  0  0 1 0 1 = 5
//0  0  0  0 0 0 0 = 0


//activity

//console.log(12|4);


//16 8 4 2 1  //12-8 //4
//0  1 1 0 0 = 12
//0  0 1 0 0 = 4
//0  1 1 0 0 = 12


//console.log(6&2);


//bitwise OR
// A B A|B
// 1 0 1
// 1 1 1
// 0 1 1
// 0 0 0

//console.log(10|5);

//64 32 16 8 4 2 1


//activity
//console.log(25|26);
//console.log(8|6);



//bitwise XOR (exclusive OR)

//a b a^b
//1 0 1
//0 1 1
//1 1 0
//0 0 0

//console.log(10^12);    



                                         //conditionals
                                         //01-if.js
                                         
//print number is positive if a number is positive

let num = 1;

if(num>0) {
    console.log("The number is positive");
}          

                                       //02-if-else.js

//check if a number is positive or negative

let num  = -1;

if(num<0) {
    console.log("The number is negative");
} else {
    console.log("The number of positive");
}                                       

                                  //03.else-if.js

//check if the number is positive, negative or 0

let num = 0;

if(num>0) {
    console.log("number is pos");
} else if(num===0) {
    console.log('number is neither neg nor pos');
} else {
    console.log('number is negative');
}

                                   //04.problems.js

// You are at a E-Commerce Site
// At the time of Checkout
/*
* Verify their email
* Verify their loginstatus
* Verify their cardInfo
only then Checkout successful
otherwise Check your Email, Login, Cardinfo
*/

// Login Pages
// Check if user is logging from one of these:
/**
 * Email
 * Facebook
 * Gmail
 * If any of login detail are available then Login Success otherwise register
 */


let isEmailVerified = true;
let isLoggedin = false;
let isCardVerified = true;

if(isEmailVerified && isLoggedin && isCardVerified) {
    console.log('Verification successful');
} else {
    console.log('please check your email, login or cardinfo');
}

                                //05.Temperature.js
                                 
// Check Temparture 
/**
 * Temp below 20 its winter
 * Temp above 40 its hot
 * Temp between 20 and 40 spring
 * 45 and above should be summer
 */

//>45 = summer;
//>40 = hot;

let temp;
if(temp>=45) {
    console.log('It is summer');
} else if(temp>40) {
    console.log('It is hot');
} else if(temp>=20) {
    console.log('It is spring');
} else {
    console.log('It is winter');
} 

                               //06.Marks.js

// You are given a variable marks. Your task is to print:

// - AA if marks is greater than 90
// - AB if marks is greater than 80  and less than or equal to 90
// - BB if marks is greater than 70 and less than or equal to 80
// - BC if marks is greater than 60 and less than or equal to 70
// - CC if the marks is less than or equal to 60


let marks=60;

if(marks>90) {
    console.log('Grade AA')
} else if (marks>80) {
    console.log('Grade AB')
} else if(marks>70) {
    console.log('Grade BB')
} else if(marks>60) {
    console.log('Grade BC')
} else {
    console.log('Grade CC')
}

                               //07.More-problems.js

/*Write a JavaScript program to check the divisibility of a number by 5 and 11. 
The program should:
Print "The number is divisible by both 5 and 11" if the number is divisible by both 5 and 11.
Print "The number is divisible by 5 but not 11" if the number is divisible by 5 but not by 11.
Print "The number is divisible by 11 but not by 5" if the number is divisible by 11 but not by 5.
Print "The number is neither divisible by 5 nor 11" if the number is divisible by neither 5 nor 11 
*/

let num = 20;
if(num%5 === 0 && num%11 === 0) {
    console.log("The number is divisible by both 5 and 11");
} else if(num%5 === 0) {
    console.log("The number is divisible by 5 but not 11");
} else if(num%11 === 0) {
    console.log("The number is divisible by 11 but not by 5");
} else {
    console.log("The number is neither divisible by 5 nor 11");
}


//Write a Javascript program to check whether a character is alphabet or not.

let alphabet = "b";
if ((alphabet >='a' && alphabet <='z') || (alphabet >= 'A' && alphabet <= 'Z')) {
    console.log("it is a alphabet");
}else {
    console.log ("not a alphabet");
}

                                      //08.Ternary.js

//ternary operator in JS is like a shorthand for if else
//the word ternary comes from a latin word called ternarius 
//which means composed of three parts

//condition ? expression_if_true : expression_if_false
//example

 let marks = 75;
marks>40 ? console.log("passed") : console.log("failed");

//age to vote
 let age=18;
 age>=18? console.log("Right to vote") : console.log("can't vote")

//when not to use
//when it hurts readability

/* let score = 85;
let grade = score > 90 ? "A" : score > 80 ? "B" : score > 70 ? "C" : score > 60 ? "D" : "F";
console.log(grade); */


//Write a Javascript program to check whether a year is leap year or not.
//condition 1 - all years which are divisible by 4 but not the ones divisible by 100
//condition 2 - all years divisble by 400

/* let year = 2025;

if((year%4 === 0 && year%100 != 0) || (year%400 === 0)) {
    console.log(year,'is leap year');
} else {
    console.log(`${year} is not a leap year`);
} */


// Write a Javascript program to check whether a character is an alphabet, digit or a special character.

let char = 7;

if((char>='A' && char<='Z') || (char>='a' && char<='z')) {
    console.log(`${char} is an alphabet`);
} else if(char>=0 && char<=9) {
    console.log(`${char} is a number`);
} else {
    console.log(`${char} is a special character`);
}          

                                      //09.Switch.js

//use switch when you are comparing one value against multiple options/conditions
//or in other words multiple cases

/* 
switch (expression) {
    case value1:
      // code block
      break;
    case value2:
      // code block
      break;
    ...
    default:
      // default code block
  }

*/



/**
 * Create a program using if else where you take user role 
 * and return user priviliges for that role
 * Roles: admin, Sub Admin, user, teacher
 * Admin - Get Full Access
 * Sub Admin - Gets Access to create/delete courses
 * Teacher - Gets access to create / delete tests
 * user - gets access to only consume content.
 */


let role = 'user'; 

if(role==="admin") {
    console.log('You have full access');
} else if(role === "sub admin" ) {
    console.log('You have access to create/delete');
} else if(role === "Teacher") {
    console.log("You have access to create/delete tests");
} else {
    console.log("You only have to access to consume content");
}

//same in switch
switch(role) {
  case "admin":
    console.log("You have full access");
    break;
  case "sub-admin" :
    console.log("you have access to create/delete courses")
    break;
  default:
    console.log('You have no access')
}
 
                                             //Loops
                                             //01.Hello-world.js

//explanation and activity
//so I want you to all to write code to print numbers from 1 to 5
//you see how repetitive tht is?
//now we are going to use a loop to print the numbers without any repetitive code
//js has many loops
//today we are going to discuss a "for loop" in JS


//loop - is a set of instructions that runs again and again until a certain condition is met

//when to use a for loop? - when you know how many times you want the loop to run


/*
for(initialization, condition, increment) {
//code to be executed
}
*/
//analogy ? condition - singing happy birthday until the candles are all blown
//code block - sing happy birthday


//what do you think this prints??

 for(let i=0; i<5; i++) {
    console.log(i); 
} 


/*
how the for loop works
- initialize
- check condition 
- execute the code
- increment it
- check condition 
- execute code
- increment it
- check condition 
-...

- until condition is not met
- then exit the code block

*/


//activity
//write a for loop to print hello world 10 times
let char="Hello";
for(i=0;i<=10;i++){
    console.log("hello");
}

//numbers from 0 to 5

for(i=0;i<=5;i++){
    console.log(i);
}

//DRY - DO NOT REPEAT YOURSELF                                             
            
                                   //02.Loops.js

//explanation, activity
//in tthe previous problem,we were increment by 1 value after each iteration
//but we can increment it by any value

/* for(let i=1; i<10; i+=2) {
    console.log(i);
} */

//tell me what values will be printed here??
//1,3,5,7,9 
//2,4,6,8,10
//2,4,6,8


//now do this problem
//I want you to write a for loop to get the following outcome

//10
//20
//30
//40
//50
//60
//70
//80
//90
//100

for(let i=10; i<=100; i+=10) {
    console.log(i);
}                                    

                                         //03.scope.js

//lets move to a new concept called scope in JS
//scope refers to where a variable or a function can be accessed in your code

//different kinds of scope :

//global scope - Accessible from anywhere in the code.
//Function scope - Not accessible outside the function.
//Block Scope - Variables declared inside a block {} are only accessible within that block.
//Lexical Scope - will be introduced when functions topic is introduced


//for example //block scope

/*  for(let i=0; i<5; i++) {
    const name = "Noora"
    console.log(i);
}  */

//console.log(i);

//what do you think will happen??
//the variable i is scoped to the block of the for loop
//a variable declared using let or const inside a block of code can not be
//accessed from outside


//so what exactly is a block??
//The block can be a loop, an if statement, or any section of code between {}.



//what do you think will be the output?? 


//now lets just declare it globally
/* 
let name = "Noora"; */
//console.log("Noora");

//so let is a block or function scoped variable and can't be accessed from outside
//same rule applies to const



//now what about var?
//although we won't be using var much, I would still like you to know
//about the scope of var because it is an important interview question

//Important: var does NOT have block scope — but it DOES have global scope and function scope

//example
//what changed from previous example? what will be the output?
for(var i=0; i<5; i++) {
    //console.log(i);
}

//console.log(i);

const batch = 'BCA';

{batch='AI ML'
    console.log(batch);
}

 //accessible outside the block because var doesn't respect block scope

// Even though `i` was declared inside the for loop block,
// it's still accessible outside because `var` ignores block scope



/*Key Takeaway for Students:
let and const are block scoped a → variables declared inside {} are not accessible outside.
let and const are also function scoped -> variables declared inside functions are not accessible outside

var is not block scoped, but global scoped or function scoped
*/                                         
                                          
                                            //04.Problems.js

//two problems

//problem 1
/**
 * Write a program to print table of 3
 * 3 x 1 = 3
 * 3 x 2 = 6
 * 3 x 3 = 9
 */

//+ - concatenation means adding both strings without giving space
//, - jst prints the same values by giving space

/* for(let i=1; i<=3; i++) {
    console.log("3 x", i,"=",i*3);
}  


   for(let i=1; i<=3; i++) {
        console.log("3 x"+ i+"="+i*3);
    
    }   */

//another example
//3 + 1 = 4
//3 + 2 = 5
//3 + 3 = 6

/* for(let i=1; i<=3; i++) {
    console.log(i+3);
} */

/*  for(let i=1; i<=3; i++) {
    console.log("3 +"+i+"= "+i+3);
}  */


//another example
//3 + 1 = 4
//3 + 2 = 5
//3 + 3 = 6

//template literals
/* for(let i=1; i<=3; i++) {
    console.log(`3 + ${i} = ${i+3}`)
} */
//backticks

//3 + 1 = 4
//3 + 2 = 5
//3 + 3 = 6
 
//identify the bug and why is it a bug??
/*  for (let i = 1; i <= 3; i++) {
    console.log(`3 + ${i} =  3 + ${i}`);
}  */
//3 + 1 = 3 + 1 
//3 + 2 = 3 + 2 
//3 + 3 = 3 + 3 


//template literals
//The whole thing is a string (enclosed in backticks ` `).
//Anything you put inside ${...} is evaluated as JavaScript code — variables, expressions, even function calls.
//The result of that expression is converted to a string and inserted into the final output.


//problem 2 : version 1
// **** 
//console.log('****');
//use for loop
//you can google and try to understand
//don't use AI


/* 
let sum ='';
for(let i=0; i<4; i++) {
    sum+="*"   
}
console.log(sum);
*/
//sum = ""; initialized sum with empty string

//problem 2 : version 2
//what happens when I change it to sum+=sum;

for(let i=0; i<4; i++) {
    let sum ='*';
    sum+=sum;
}
console.log(sum);


//16 //8

//problem 3: version 3
//what happens when we delcare sum = '' inside the loop and not outside??

//what will be the result??
//use a pen and paper to give me the answer

/* for(let i=0; i<4; i++) {
    let sum ='';
    sum+="*"
}

console.log(sum);   */                                            

                                //05.pattern-problems.js

/**
  *
  **
  ***
  ****
 */

let sum = '';
for(let i=0; i<4; i++) {
  sum+='*';
}
console.log(sum);


/* let pattern = '';
for(let i=0; i<4; i++) {
  pattern+='*';
  console.log(pattern);
} */                                

                              //06.pattern.js


/*
1
12
123
1234
12345
123456
1234567
12345678
*/

let temp = '';
for(let i=1; i<9; i++) {
    console.log(temp+=i);
}                              

                                   //07.pattern.js

//2 problem


// ****
// ****
// ****
// ****


/* for(let i=0; i<4; i++) {
    let temp = '';
    for(j=0; j<4; j++) {
        temp+='*'
    }
    console.log(temp);
} */

//3 problem

/*
9
98
987
9876
98765
987654
9876543
98765432
987654321
*/

let sum = '';
for(let i=9; i>0; i--) {
    sum+=i;
    console.log(sum);
}

                                      //08.pattern.js


/*

 1 2 3 4 5
 6 7 8 9 10
 11 12 13 14 15
 16 17 18 19 20
 21 22 23 24 25

*/

//lets print the first line first
/* let temp = '';
for(let i=1; i<=5; i++) {
    temp+=i+' ';
}
console.log(temp);
 */
/*

 1 2 3 4 5
 6 7 8 9 10
 11 12 13 14 15
 16 17 18 19 20
 21 22 23 24 25

*/

//first principles thinking - breaking down a complex task into smaller tasks


//printing numbers from 1 to 25
/*  let count = 0;
for(let i=0; i<5; i++ ) {
    for(let j=0; j<5; j++) {
        count++
        console.log(count);
    }
}  */
//printing them line by line //introduce another variable to concatenate them
/* let count = 0;
let temp = '';
for(let i=0; i<5; i++) {
    for(let j=0; j<5; j++) {
        count++
        temp = temp + count + ' ';
    }
    console.log(temp);
}  */

//temp should be inside //to break the concatenation with every iteration of outerloop

/* let count = 0;
for(let i=0; i<5; i++) {
    let temp = '';
    for(let j=0; j<5; j++) {
        count++
        temp = temp + count + ' ';
    }
    console.log(temp);
}  */
                                             
                                           //09.pattern.js


//print 12345

//print
//12345
//12345
//12345
//12345
//12345

/* for(let i=1; i<=5; i++) {
    let temp = ''
    for(let j=1; j<=5; j++) {
        temp+=j;
    }
  console.log(temp);  
} */


//12345
//1234
//123
//12
//1

for(let i=5; i>0; i--) {
    let temp = ''
    for(let j=1; j<=i; j++) {
        temp+=j;
    }
  console.log(temp);  
}

// Variable 	Role
//   i	        Controls how many numbers to print in each line (decreases from 5 to 1)
//   j       	Builds the actual line by counting up from 1 to i


                             //10.pattern.js

/*
     8
    88
   888
  8888
 88888
*/

//how I would view this as is maybe I will just add 1s instead of all the spaces and print them

/*
 11118
 11188
 11888
 18888
 88888
*/

//let me print only ones

/* for(let i=5; i>0; i--) {
    let temp = '';
    for(let j=0; j<i; j++) {
        temp+=1
    }
    console.log(temp);
} */

//let me attach 8s and replace ones with space now
/* let num = '';
for(let i=5; i>0; i--) {
    let temp = '';
    num+=8
    for(let j=0; j<i; j++) {
        temp+= ' '
    }
    console.log(temp+num);
}  */


//remove space in the last line 
let num = '';
for(let i=5; i>0; i--) {
    let temp = '';
    num+=8
    for(let j=0; j<(i-1); j++) {
        temp+= ' '
    }
    console.log(temp+num);
}                              

                                 //11.pyramid.js


  /*  
    *
   ***
  *****
 *******
********* 
*/

//1111*1111
//111***111
//11*****11
//1*******1
//********* 

//generate 1s
/* for(let i=1; i<5; i++) {
    let temp = ''
    for(let j=0; j<(5-i);j++) {
        temp+=1
    }
    console.log(temp);
} */

//1111*1111
//111***111
//11*****11
//1*******1
//********* 
//generate stars
/* let star = '*';
 for(let i=1; i<=5; i++) {
    let temp = ''
    for(let j=0; j<(5-i);j++) {
        temp+=1
    }
    console.log(temp+star);
    star+="*"+"*"
} 
 */

//1111*1111
//111***111
//11*****11
//1*******1
//********* 
//generate ones on the rigt hand side and replace 1s with spaces
/* let star = '*';
 for(let i=1; i<=5; i++) {
    let temp = ''
    for(let j=0; j<(5-i);j++) {
        temp+=' ';
    }
    console.log(temp+star+temp);
    star+="*"+"*"
} */                                 

                                               //12-pattern.js

  /*  
    *
   ***
  *****
 *******
********* 
*/

/*
1111*1111
111***111
11*****11
1*******1
*********
*/

//first principles thinking
//1s,stars,1s
/*
1111
111
11
1
*/

/* for(let i=4; i>0; i--) { 
  let temp = '';
  for(let j=0;j<i; j++) {
    temp+='1';
  }
 console.log(temp);
} */

//lets add the stars
/*
1111*1111
111***111
11*****11
1*******1
*********
*/

let star = '*'
for(let i=4; i>=0; i--) {  
  let temp = '';
  for(let j=0;j<i; j++) {
    temp+=' ';
  }
 console.log(temp+star+temp);
 star+='*'+'*';

}                                               
                                     //Funtions
                                     //01-basics.js

//explanation
//activity

//A function is a block of code designed to perform a specific action
//you can define it once and reuse it multiple times


//this is the function syntax 
/*

function name(parameter1, parameter2, parameter3) {
  // code to be executed
}

*/



//lets write a function

// program to say hello
//Two stages
//you define the function to perform that specific task
//and invoke/call it multiple time to repeat the same action


//function without params
/* function sayHello() {
  console.log('Hello!')
} */

/* sayHello();
sayHello();
sayHello();
sayHello(); */


//function with params/default

/* function sayHello(name="JohnDoe") {
  console.log(`Hello ${name}`);
}

sayHello();
sayHello(); */

//function arguments are the values received by the function when it is invoked
//Function parameters are the variables listed in the function definition


//activity1
//Write a function called `welcomeUser` that takes 2 parameters: name and age
//It should print a message like: "Welcome Alice! You are 25 years old."

function greetUser(name,age) {
  console.log(`Hello ${name}. You are ${age} years old`);
}

greetUser('Noorjaha',20)


//A function to calculate area of a rectangle (length and breadth as parameters)
/////It should print a message like: "The area of the rectangle is 120 cm."

function getArea(length,breadth) {
  let area = length * breadth;
  console.log(`The area of the rectangle is ${area} cm`)
}

getArea(3,5);


//why do we need a function??
//how to call a function
//function syntax
//paramters
//arguments

//parameters are variables that we list in our function definition
//arguments are the values that you pass to the function when you invoke it



//return keyword //why do we need a return keyword //peculiar behaviour??
//once return statement runs, functions stops executing 
//switch
//if statements
//hoisting
//memory allocation
//execution phase



                                           //02.return.js


// return vs console.log
//storing return value in a variable
//function exit after return
// activity

// Until now we were simply printing the value inside the function,
// but not using that value anywhere else.

// For example:
//calculate area of rectangle //output should be something like
//area of the rectangle is 120 cm.


/* function areaOfRectangle(length,breadth) {
    let area = length * breadth;
    console.log(`Area of the rectangle is ${area} cm`)
}  */

/* areaOfRectangle(5,4) */


// ❓ But where are we storing or using this value? Nowhere!

// 👉 Enter the `return` keyword

// The `return` statement is used in a function when you want the
// value to be stored somewhere
// So that you can store it, log it, or use it in further calculations.

// Let's rewrite the area function using `return`


function getArea(length,breadth) {
    return length*breadth;
}

//console.log(getArea(4,5));

const area1 = getArea(4,5)
console.log(area1) //20
const area2 = getArea(1,2)
console.log(area2) //2

//invoke the function

// 🔴 Important:
// Once a `return` statement runs, the function exits immediately
// Any code written after `return` is ignored

//example

function greetUser() {
    return "hello";
    console.log("Noorjaha");
}

console.log(greetUser())


// ✅ Summary:
// - Use `console.log()` when you want to show the output immediately
// - Use `return` when you want to send the value back and use it later

// Activity:
// Function: convert Celsius to Fahrenheit
//you need to give temp in celsius as argument and your function should return tem in fahrenheit
// Formula: (Celsius × (9/5)) + 32 = Fahrenheit 

function tempinF(cel) {
    const fheit =  (cel*(9/5))+32;
    return fheit
}

console.log(tempinF(32))                                           



                                           //03.simple-calc.js


///Write a function calculate(num1, num2, operator) where:
//operator is a string: "+", "-", "*", or "/".
////The function returns the result of applying the operator on num1 and num2.

//activity1
//so lets say if I write

//calculate(8,5,"+"") //it should return 8
//calculate(8,5,"-") //it should return 3


function calculate(num1,num2,operator) {
    switch(operator) {
        case "+":
            return num1+num2;
        case "-":
            return num1-num2;
    }
}
//console.log(calculate(2,3,"+")); //5


 function calculate(num1,num2,operator) {
    switch(operator) {
        case "+" :
            return (num1+num2);
        case "-" :
            return (num1-num2);
        case "*" :
            return (num1*num2);
        case "/":
            return(num1/num2);
    }
}  

/* console.log(calculate(10,0,"/")); */



//activity2
//Write a function repeatString(str, times) that returns the string str repeated number of times.

//example
//Repeat String
//Write a function repeatString(str, n) that returns the string "n" number of times.
//repeatString("Hi! ", 4);  // returns "Hi! Hi! Hi! Hi! "

//use repeat method
//use loop

/* function repeatString(text,num) {
    let str = '';
    for(let i=0; i<num; i++) {
        str+=text+ ' ';
    }
    return str;
}
console.log(repeatString("hello",2)) */ 

                                                 //04-hoisting.js

//lets see how js reads code before running it
//what do you think happens when I print a variable before I declare it??

console.log(stream);  //BCA //not defined //undefined //error 
//Cannot access 'stream' before initialization

var stream = "BCA"; 

//what do you think happens when I invoke a function before I define it??

greetAll();  //hello all //error //undefined

function greetAll() {
    console.log('Hello all!')
}
 


//to understand this behaviour, we need to understand the default behaviour of JS

//JS has execution context which has two phases


//memory allocation phase

//what is hoisting
//-js scans the code and reserves memory for variable declarations and function declarations
//this is called hoisting

//variables
// Variables declared with `let` and `const` are hoisted but NOT initialized.
// They exist in a "Temporal Dead Zone" (TDZ) from the start of their scope
// until the declaration line is executed.
// Accessing them before declaration causes a ReferenceError.


//functions
// Function declarations are fully hoisted — their entire definition is moved
// to the top of the execution context during the memory allocation phase.
// This means you can call them before their place in the source code.

//execution phase
//-it runs the code line by line

//summary
// 1. Memory Allocation Phase:
//    - JS scans the code and reserves memory for:
//       • Variable declarations (but does not assign values yet)
//       • Function declarations (the whole function is stored in memory)
//    - This process is called **Hoisting**.

// 2. Execution Phase:
//    - JS runs the code line by line.


//The Temporal Dead Zone is the gap between when the variable is hoisted (during memory phase) and when it is declared (during execution).
//They're in a Temporal Dead Zone (TDZ) from the start of the scope until their declaration line.


                                                    //05.hoisting-2.js

/* console.log(city); // ??error - not initialized

let city = "Delhi"; 
console.log(city);  */

//output?? //undefined //error
//explanation??


//var is hoisted and initialized with undefined value


/* console.log(course);  //error

let course = "Web Development"; */

//output??
//explanation??


//(Explanation: let is hoisted but not initialized — TDZ error.)

/* greet(); // because entire function definition is hoisted

function greet() {
  console.log("Good morning!");
}  */


//output??
//explanation??

//(Explanation: Function declarations are hoisted completely.)

/* var language = "JavaScript";

function test() {
  console.log(language); // ?? javascript //undefined due to hositing //
  var language = "Python";
  console.log(language); // ??python
}

test();   */


//output??
//explanation??



//Explanation: Inside the function, var language is hoisted to the top of the function scope
// , shadowing the outer variable. It's undefined at first, then assigned "Python".


/* var language = "JavaScript";

function test() {
  console.log(language); // ??undefined //javascript 
  
}

test();  */

//output??
//explanation??


//This is because of lexical scope in JavaScript. 
// Functions have access to variables in their outer scope — the scope in which they were defined.
//There’s no language defined locally in the test function, 
// so it “reaches out” to the global scope and finds it.


/* let language = "JavaScript";

function test() {
  console.log(language); // undefined //javascript //error //
  let language = "python"
}

test();   */


//output??
//explanation??

//language is declared using let in the global scope.
//The function test() is also defined in the global scope.
//When test() runs, it executes console.log(language).
//Because language is not declared inside the function, JavaScript looks outward to the enclosing scope (the global scope) and finds it.
//Since language has already been declared and initialized before test() is called, the value "JavaScript" is correctly logged.

test();  
var language;

function test() {
  console.log(language); // ??undefined //reference error
  
}
//output??
//explanation??


//This line declares a variable language using let, but does not assign it any value. So its value is undefined at this point.
//The function test refers to the language variable from the outer scope (global scope in this case), because there’s no local variable named language declared inside test.
//At the time of logging, language is declared but not initialized with any value. So it holds the value undefined.

/*  test();    

let language;

function test() {
  console.log(language); // ??
  
} */ 


  //output??
//explanation??


//Variables declared with let and const are not hoisted like var.

//They do get hoisted, but they are not initialized, 
// and are placed in a "temporal dead zone (TDZ)" from the start of the scope 
// until the declaration is encountered.

//You call test() before the let language; line has been reached.
///Inside the test() function, console.log(language) tries to access language.
//But language is still in the TDZ, so JavaScript throws a ReferenceError.                                                    

                                                       //06-nested-functions.js

let college = "GDC"

function outer() {
    let city = "Hyderabad"
    console.log('This is the outer function')
    function inner() {
        console.log(`This is the inner function.${city},${college}`) 
        function innerInner() {
            console.log('something')
        }

        innerInner();
    }
    inner();
}
outer();


 //function is not defined //inner function will work //ignores the bloclk
/* inner(); */
//output?? //what do you think will print?

//you can not access inner function from outside the outer function
//The inner function has access to the variables and parameters of the outer function.
//lexical scope     

                                                   //07-call-backs.js


//introducing function call backs
//a callback is a function which is passed as an argument to another function

//example
//write a function to say bye
//pass it as an argument to be called inside another function called greetUser
//when we invoke greetUser, it should print Hi! and then print bye!
 function sayBye() {
    console.log("bye");
}

//sayBye() //bye!!

function greetUser(param) {
    console.log('hi');
    param();
}

greetUser(sayBye());

                                               //08-defintions.js

//so far we have seen function declarations
//write a function to return the square of a number

//function declaration



 /* function squareNum(n) {
    return n*n;
}  */


/* console.log(squareNum(2)); */

//function expression

/* const squareNum = function (n) {
    return n*n
}

console.log(squareNum(4)); */

/* const squareNum = (n) => {
    return n*n
}

console.log(squareNum(5)); */


//how many ways can I declare a function??
//3 ways
//function declaration
//function expression
//arrow function


/* function squareNum() {
    console.log('hello')
} */

/* const squareNum = function (num) {
    console.log(num*num);
} */                                               


/* function sayGreetings(callback) {
    console.log('hello')
    console.log(callback())
}

function sayBye() {
    return 'bye'
}

sayGreetings(sayBye); */


//why do we need callbacks??
//To delay execution until a certain point.
//to keep your code modular                                                   

                                                      //09.anonymous.js

//so lets learn about settimeout function
//setTimeOut is a built in JS function which executes the task after a certain delay
//activity


//write a function to say hello
//delay its execution by 2 seconds

/* const sayHello = function() {
    console.log('hello')
} */



//1 sec = 1000ms
//setTimeout(function,ms) //1000

setTimeout(() => {
    console.log('hello')
},5000);


/* const sayHello = function () {
    console.log('Hello!')
}
 */
//to delay it, we can use set time out 
//set time out takes 2 parameters

/* setTimeout(sayHello,3000)  */



//lets say we don't want to write a seperate function just to be used inside setTimeout
//then we can use an anonymous function to be used only inside setTimeout
//rewrite setTimeout using anonymous functions

/* setTimeout(function () {
    console.log('Hello!')
},3000
) */

setTimeout(() => {
    console.log('Hello!')
},3000
) 

//write a setTimeout function to print your name using all 3 different ways
//firstly use a function inside the settimeout
//secondly use anonymous function expression
//thirdly use anonymous arrow functin
//3 seconds delay                                                      

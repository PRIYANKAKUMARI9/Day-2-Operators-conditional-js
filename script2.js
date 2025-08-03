// // //  Part 1: JavaScript Operators
// // // 🔸 What Are Operators?
// // // Operators are special symbols used to perform operations on variables and values.

// // // 🔸 Types of Operators:
// // // Arithmetic Operators

// // // Assignment Operators

// // // Comparison Operators

// // // Logical Operators

// // Unary Operators

// // Ternary Operator

// // String Operators

// // ✅ 1. Arithmetic Operators
// // Operator	Meaning	Example
// // +	Addition	a + b
// // -	Subtraction	a - b
// // *	Multiplication	a * b
// // /	Division	a / b
// // %	Modulus	a % b
// // ++	Increment	a++
// // --	Decrement	a--



// // 1 age group classifier project operators

// let name ="pinki";
// let age = 17;
// let groupp="";

// if(age<10){
//     groupp="childe"
    
// }
// else if(age>=10 && age<= 20){
//     groupp="teenager" 
// }
// else if(age>=20 && age<=30){
//     groupp="adult"
// }
// else if(age>=30 && age <=50){
//     groupp="senior"
// }
// else{
//     groupp="old man"
// }

// console.log(name + " "+"your age" + " "+ age + " " +"ocording" + " " + groupp + " "+"hai");


// //even odd number 

// let number =40 

// let result=(number=>40)?"sinear" : "teenager";
// console.log(result);


//project: Compare Two Numbers

// let a=20;
// let b=30;

// if(a<=20){
//  console.log("their is 20 se log kam hai");
 
// }
// else if(b>=30){
// console.log("yeha 30 se jyada log hai bhojan ke liye");

// }
// else{
//     console.log("sabhi prkar ke log hai");
    
// }

//Project: Calculate Discount
//Operators Used: *, -, /, if...else


    // let prizeCX=1000;
    // Dis=50;

    // let result=(prizeCX * Dis)/100;
    // let finalDis=prizeCX - result;
    // console.log("cx after discount money = " ,finalDis);
    


//     Project: Simple Login System
// Operators Used: ===, && (AND logical operator)



// let username="priyanka kumari";
// let password="Priyanka@12"

// if(username==="priyanka kumari" && password === "Priyanka@12"){
//     console.log("currect loging priyanka");
    
// }
// else{
//     console.log("wrong input prinka not loging");
    
// }

//Q1: Swap Two Numbers Without Third Variable

// let  a= 20;
// let  b= 100;

// a=a+b;//a=120
// b=a-b// 120-100=b=20
// a=a-b//120-20=100

// console.log("a=20 but now=" ,a );
// console.log(" b=100 but now= " , b);

//Check if a Number is Divisible by 2 and 5

// let a= 9;
// if(a%2 === 0 && a%5 === 0){
//     console.log(" that ",a, " is divide bye 2 and 3 ");
    
// }
// else{
//     console.log("that" , a , " not divide 2,3");
    
// }


// Find Maximum of Three Numbers

// let a=20,b=30 ,c=100;

// let check=(a>b && a>c) ? a : 
//            (b>a && b>c) ?b :c;
//            console.log(check);
           

 
//Check Leap Year

let year =2024;

let leapcheck=(year %4 ===0 && year %100 !== 0) || (year%400 ===0);
console.log(leapcheck ? "leap year 2025 hai " : " leap year nhi hai 2025");

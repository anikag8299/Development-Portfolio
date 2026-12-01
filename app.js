// console.log("This is console");
// let a=8;
// let b=9;
// const c=99;
// console.log(a+b+c);

// //3. Template literals:
// let pencil=10;
// let erasor=5;
// let o="Price"+ " " +  "is" + (pencil+erasor) + "."
// console.log(o);
// let o2=`Price is: ${pencil+erasor} .`;
// console.log(o2);

// //4. operators in JS

// //arthimetic
// let add=a+b;
// let div=b/a;
// console.log(`${add} , ${div}`);

// //unary
// let m=a++;
// console.log(`${a},${m}`);

// //assignment
// b+=5;
// console.log(`${b}`);

// //comarison
// let age=9;
// let age2=99;
// let isAdult=age>18;
// console.log(isAdult);
// console.log(age2>=18);
// console.log(age==age2);
// console.log(age!=age2);

// //===
// m="123";
// n=123;
// console.log(m==n);
// console.log(m===n);
// console.log(null==undefined);
// console.log(null===undefined);
// console.log('a' < 'A');


// //conditional statement:
// //if statement:
// age=6;
// if(age>18){
//     console.log("vote ")
// }
// else{
//     console.log("not vote");
// }

// //9. Practce ques:
// let color="red";
// if(color=="red"){
//     console.log("Stop");
// }
// if(color=="yellow"){
//     console.log("wait");
// }
// if(color=="green"){
//     console.log("Go");
// }

// //else if
// age=556;
// if(age>18 && age<=100){
//     console.log("Adult");
// }
// else if(age<18 && age>0){
//     console.log("Small");

// }
// else{
//     console.log("invalid");
// }

// //12.Practice ques popcorn
// let size="L";
// if(size=="XL"){
//     console.log(`Price is: 250`)
// }
// else if(size=="L"){
//     console.log(`Price is: 200`)
// }
// else if(size=="M"){
//     console.log(`Price is: 100`)
// }
// else{ 
//      console.log(`Price is: 50`)
// }

// //Nested if else
// let marks=44;
// if(marks>=33){
//     if(marks>=80){
//         console.log("O");
//     }
//     else{
//          console.log("A");
//     }
// }
// else{
//      console.log("F");
// }

// //Logical operator:
// let n1=4;
// let n2=2;
// let n3=6;

//      console.log(n1>n2 && n1>n3);
// console.log(!(n1>88));
// console.log(n1==n2 || n1>n2);

// //15. Practice ques:
// //1. Good String
// let str="a";
// if(str.length>3 && str[0]=='a'){
//     console.log("Good String");
// }
// else{
//     console.log("Not good");
// }

// //truthy and falsy
// if(""){
//     console.log("True value");
// }
// else{
//     console.log("False value");
// }

// //switch statements:
// let col="red";
// switch(col){
//     case "rd" : 
//     console.log("stop");
//     break;
//     case "yellow" : 
//     console.log("ready");
//     break;
//     case "green" : 
//     console.log("go");
//     break;
//     default:
//         console.log("Wrong value")


    



// }

// //18.Practice ques:
// let day="Monday";
// switch(day){
//     case "Monday" :
//         console.log("Monday");
//         break;
//         case "Tues" :
//         console.log("Tues");
//         break;
//         case "Wed" :
//         console.log("Wed");
//         break;
//         case "Thur" :
//         console.log("Thur");
//         break;
//         case "Friday" :
//         console.log("Friday");
//         break;
//         case "Saturday" :
//         console.log("Saturday");
//         break;
//         default:
//             console.log("Wrong day");

// }

// //19. Alert and PROMPT:
// alert("Ohh you refreshed");
// console.error("Error MSg");
// console.warn("Warning");
// let namePrompt=prompt("Enter name");
// // console.log(namePrompt);
// let agee=prompt("Enter age");


//20. Assignment
//a.
// let n=99;
// if(n%10==0){
//     console.log("Good");
// }
// else{
//     console.log("Bad");

// }

//b
// let name=prompt("Enter a");
// let age=prompt("Enter age");
// alert(name + " is" + age);

//c.
//Qs3. Write a switch statement to print the months in a quarter.
// Months in Quarter 1 : January, February, March
// Months in Quarter 2 : April, May, June
// Months in Quarter 3 : July, August, September
// Months in Quarter 4: October, November, December
// [Use the number as the case value in switch]
// let q=2;
// switch(q){
//     case 1:
//         console.log("January, February, March");
//         break;
//     case 2:
//         console.log("October, November, December");
//         break;
//     case 3:
//          console.log("April, May, June");
//         break;
//      case 3:
//          console.log("July, August, September");
//         break;
//     default:
//         console.log("invalid");

// }

//d.
// Qs4. A string is a golden string if it starts with the character ‘A’ or ‘a’ and has a total
// length greater than 5.
// For a given string print if it is golden or not
// let str="Anika";
// if((str[0]=='A' || str[0]=='a') && str.length>5){
//     console.log("Golden string");
// }
// else{
//      console.log("not Golden string");
// }

//e
//Qs5. Write a program to find the largest of 3 numbers.
// let a=prompt("Enter n");
// let b=prompt("Enter n");
// let c=prompt("Enter n");
// if((a>=b) && (a>=c)){
//     console.log(`${a} is largest`);
// }
// else if((b>=a) && (b>=c)){
//      console.log(`${b} is largest`);

// }
// else{
//      console.log(`${c} is largest`);
// }

//f.
//Qs6 (Bonus). Write a program to check if 2 numbers have the same last digit.
// Eg : 32 and 47852 have the same last digit i.e. 2
// let a=prompt("Enter n");
// let b=prompt("Enter n");
// let alastdig=a%10;
// let blastdig=b%10;
// if(alastdig==blastdig){
//     console.log("same");
// }
// else{
//     console.log("not same");
// }

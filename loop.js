//for loop
// for (let i=1;i<=10;i++){
//     console.log(i)
// }

// for(let i=10;i>=1;i--){
//     console.log(i)
// }

// let data=[1,2,3,4,5]
// for(let i=0;i<=4;i++){
//     console.log(data[i])
// }

// let data=[
//     {name:'Akhila',loc:'Nellore'},
//     {name:'Sruthi',loc:'Ongole'},
//     {name:'Ashwini',loc:'Hyderabad'}
// ]
// for(let i=0;i<=2;i++){
//     console.log(data[i].loc)
// }

// for each
// let data=[
//     {name:'Akhila',loc:'Nellore'},
//     {name:'Sruthi',loc:'Ongole'},
//     {name:'Ashwini',loc:'Hyderabad'}
// ]
// data.forEach((value,index,array)=>{
//     console.log(value,index,array)
// })

// for in
// let hero={
//     name:'ram',
//     age:29,
//     currentMovie:'Andhra King Thaluka'
// }
// for (let i in hero){
//     console.log(hero[i])
// }

// for of
// let data='hello JavaScript';
// for(let i of data){
//     console.log(i);
// }

// while loop
// let i=0;
// while(i<=5){
//     console.log(i);
//     i++
// }

// do while
// let i=1;
// do{
//     console.log(i);
//     i++;
// }
// while(i<=5);

// Break in for loop
// for(let i=1;i<=5;i++){
//     if(i==3){
//         break;
//     }
//     console.log(i)
// }


// Continue
// for(let i=1;i<=5;i++){
//     if(i==3){
//         continue;
//     }
//     console.log(i)
// }

// break in while loop
// let i=1;
// while(i<=5){
//     i++;
//     if(i==3){
//         break;
//     }
//     console.log(i);
    
// }

// continue
// let i=1;
// while(i<=5){
//     i++;
//     if(i==3){
//         continue;
//     }
//     console.log(i)
// }

// 1.print 1 to 5 numbers using for loop,while and dowhile
// for loop
// for(let i=1;i<=5;i++){
//     console.log(i)
// }

// while loop
// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
// }

// do while
// let i=1;
// do{
//     console.log(i);
// }
// while(i<=5);

// 2.perform break and continue with three loops
//  break in for loop
// for(i=1;i<=10;i++){
//     if(i==3){
//         break;
//     }
//     console.log(i);
// }

// break while  loop
// let i = 1;
// while (i <= 10) {
//     if (i === 5) {
//         break;
//     }
//     console.log(i);
//     i++;
// }

// break in do while
// let i=1;
// do{
//     if(i==3){
//         break;

//     }
//     console.log(i);
//     i++;
// }while(i<=10);

// continue in for loop
// for(i=1;i<=10;i++){
//     if(i==3){
//         break;
//     }
//     console.log(i);
// }

// continue in while loop
// let i=1;
// while(i<=5){
//     i++;
//     if(i==3){
//         continue;
//     }
//     console.log(i)
// }

// continue in do-while loop
// let i = 1;
// do {
//     if (i === 5) {
//         i++;
//         continue; 
//     }
//     console.log(i);
//     i++;
// } while (i <= 10);

// 3.take array of objects atleast 5 obj perform break& continue on array of objects data using for and while 

// 4.take input from user variable name is dicevalue if your
// value is 1 then print "u r dice value is 1 " same like up to six numbers using switch
// let dicevalue = prompt("Enter your dice value:");
// switch (dicevalue) {
//     case "1":
//         console.log("Your dice value is 1");
//         break;

//     case "2":
//         console.log("Your dice value is 2");
//         break;

//     case "3":
//         console.log("Your dice value is 3");
//         break;

//     case "4":
//         console.log("Your dice value is 4");
//         break;

//     case "5":
//         console.log("Your dice value is 5");
//         break;

//     case "6":
//         console.log("Your dice value is 6");
//         break;
//     default:
//         console.log("Invalid dice value!");
// }

// 5)Even or Odd Number – Take a number and check whether it is even or odd.
//  let num =Number(prompt('Enter a number: '));
//     if (num % 2 === 0) {
//          console.log('The number is Even');
//     } else {
//         console.log('The number is Odd');
//  }


// 6.take an obj with atleast 6 key value pairs access only values using for in loop
let movie = {
    title: "RRR",
    director: "S. S. Rajamouli",
    year: 2022,
    genre: "Action/Drama",
    hero: "Ram Charan",
    villain: "Ray Stevenson"
}
for (let key in movie) {
    console.log(movie); 
}

// 7.perform for of loop on arrays and strings
// arrays
// let movies = ["Three", "Hi Nanna", "Amaran", "Seetharamam", "Salaar"];
// for (let movie of movies) {
//     console.log(movie);
// }

// Strings
// let str = "Hello akhila";
// for (let ch of str) {
//     console.log(ch);
// }


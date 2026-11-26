//let value=5;
/*for(i=0;i<=5;i++){
    var value=5;
    console.log(value);
}

/*
for(j=0;j<=5;j++){
    console.log(j);
}
    */


let str="v a s k a r";
console.log(str.length);
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str.trim());//1st and last space will be removed
console.log(str.length);
console.log(str.slice(0,4));//ending value non include,means 3 is not included
console.log(str.replace("k",11)); 
console.log(str.replace("a","p"));
console.log(str.length);
//str.charAt(2);
 console.log(str[0],str[1]);
 let str1=`this is a template literal`;
 console.log(str1);
 /*let str="vask ar";
 for(let i of str){
    console.log("i=",i);
 }*/
/*
//Qs1. Prompt the user to enter their full name. Generate a username for 
// them based on the input.Start username with @, followed by their full name and ending with the fullname length
let str=prompt("enter your name");
console.log("@"+str+str.length);


let str="va   skar";
str="vaskar"
for ( let val of str) {
    console.log(val);
}
/* for - of loop is only applicable for string variable .... */

// Q1:Print all even numbers from 0 to 100
/* for(let i=0;i<=100;i++){
    if(i%2==0){
        console.log(i)
    }
}   
 */

/*Q2:Create a game where you start with any random game number. Ask the user to keep guessing 
 the game number until the user enters correct value.*/
/*correct_value=20
do{
value=prompt("enter the correct value:");
if(value==corect_value){
    console.log(value,"is the correct value");
}
else{
    console.log("sorry again try");
}
}while(value!=20);

*/
/*
//for (let key in objVar) {}
let student={
    name:"vaskar",//key:value
    class:'cse3',
    roll:157,
};
for (let key in student) {
console.log(key,":",student[key])
//console.log(student[key])
}
*/
/*
let str1="v a s k a r";
str2="abc"
str3=str1.concat(str2);
console.log(str3);
p=str3.charAt( 2 )
console.log(p)
*/
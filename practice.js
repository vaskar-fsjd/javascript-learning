console.log("hello world")
let a=10;
console.log(a);
console.log("a="+a);
 const student={
    name:'vaskar',
    roll:'3',
    class :"cse3"
 }
 console.log(student.name);
 console.log(student.roll);
 console.log(student.class);
 console.log(student["class"]);
 console.log("3**3=",3**3)
  
 /*let color;
 let mode=prompt("enter the mode");
 if(mode===dark){
    color='black'
 }
 else{
    color='white';
 }*/
/*color=12;
console.log(color);
*/
/*for(i=1;i<5;i++){
    console.log("academy of technology");
}
let a=1
while(a>0){
    console.log("apna college");
    a++;
}


let p="abcdf".toUpperCase()
console.log(p)
*/
function vowel_consonent(str){
//let value=prompt("enter the string");
let count=0;
for(let i of str){
   if(i=="a"||i=="e"||i=="o"||i=="u"){
      console.log("i=",i);
      count++;
   }
}
console.log("the no of vowel is",count);
console.log("the no of consonent=",value.length-count);
}
let value=prompt("enter the string");
vowel_consonent(value);
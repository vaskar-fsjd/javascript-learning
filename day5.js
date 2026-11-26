/*function myFunction(msg){//parameter
    console.log(msg);
}
myFunction("i love js");//argument
myFunction("i love web dev");
myFunction(123);
*/
/*function add(x,y){//local variable,scope variable
    s=x+y;
    return s;
}*/
/*add(4,3);
console.log(s);*/
/*val=add(4,3);
console.log(val);
return 0;*/
/*function vowelcount(str){
for(let i=0;i<str.length;i++){
    if(str[i]=="a"||str[i]=="e"||str[i]=="i"||str[i]=="o"||str[i]=="u"){
        console.log(`pos=${i}and value at that pos=${str[i]}`);
    }
}
}
let value=prompt("enter a string");
vowelcount(value);
*/
/*for (let val of str){
    if(val=="a"||val=="e"||val=="i"||val=="o"||val=="u"){
        console.log(val);
    }
}*/
/*let arr=["vaskar","ghosh","cse","aot","adpt","asirbad"];
arr.forEach((val,arr,string)=>
{
    console.log(val,string,arr);
});//for each loop only usable for array...not in string
*/
/*let marks=[91,84,36,58,99,95,23];
let toppers=marks.filter((val)=>{
    return val>90;
});
console.log(toppers);


//let arr=[]











let value=prompt("enter the string");
let count=0;
for(let i of value){
   if(i=="a"||i=="e"||i=="o"||i=="u"){
      console.log("i=",i);
      count++;
   }
}
console.log("the no of vowel is",count);
console.log("the no of consonent=",value.length-count);
*/
function add(x,y){
    return x+y;
}

const mul=(x,y)=>{
    return x+y;
};
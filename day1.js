const student={
    name:"vaskar",//key:value
    class:'cse3',
    roll:157,
};
console.log("student");//student
console.log(student);//all details of student object
console.log(student.name);//vaskar
console.log(student["name"]);//vaskar
console.log(student["class"]);//cse3
console.log(student.class);//cse3
console.log(typeof(student.roll));//number
//semicolon is not mandatory....but it is a good programming practice..

/*varriable
--------
1.var:variable can be re declared and updated.a global scope variable..
2.let:variable can not be re-declared but can be updated.block scope variable..
3.const:variable can not be re-declared anb can not be updated.block scope variable..

**)const variable cant be updated but const object be updated...
--------------------------------------------------------
only value of the obj be Changed ... if u change the full object(all the key or value of the object then it will give error)

const a;----->we can not write this>>const a=10;
let a;-->we write this
*/
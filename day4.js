/*let marks=[97,32,58,75,89];
//let count=0,sum=0;
console.log(marks);
console.log(typeof(marks));
//console.log(arr.replace(32,98));//thats work only for string ...not for here
for(let val of marks){
    console.log("val=",val);
}

for(inx=0;inx<marks.length;inx++){
    console.log(marks[inx]);
} 

/*for(let val of marks){
   sum=sum+val;
   count++;
}
console.log("avg=",sum/count);
console.log(`avg value of the student is ${sum/count}`);
*/
//Qs. For a given array with prices of 5 items -> [100,210,315,450,215] All items have an offer of 10% OFF
//  on them. Change the array to store final price after applying offer.
/*
let price=[100,210,315,450,215];
for(let i=0;i<price.length;i++){
    offer=price[i]/10;
    price=price[i]-offer;
    console.log(price);
}*/
/*
for(i of price){
    offer=price[i]/10;
    price=price[i]-offer;
    console.log(price);
}
    */

let name1=["vaskar","utsab","surya","sohan"];
console.log(name1);
name1.push(123);
console.log(name1);
 deleteItem=name1.pop();
console.log(deleteItem);
console.log(name1);
console .log(name1.toString());

/* in string ,if we are change anything with predefined function
then it returns another string,it not change the original string..
so we must store the change thinhgs in anoher variable to get the
change value...but in case of array to types of method are present.
..one methods are change the array.....one one types are not 
change the original array */


//Qs1. For a given array with marks of students -> [85, 97, 44, 37, 76, 60] 
// Find the average marks of the entire class
/*
let value=[85, 97, 44, 37, 76, 60] 
sum=0;
value_length=value.length
for (i of value){
    sum=sum+i;
}
//console.log(value_length)
avg_val=sum/value_length;
console.log(avg_val);
*/

str=["vaskar",123,"abcsd","wgdug","uewjwtgd","h124","1213"]
str1=str.slice(1,3)
console.log(str1);
//Splice( ) : change original array (add, remove, "replace")
str2=str.splice(2,2,"ghosh")
console.log(str2)

let arr = [2,3];
arr.unshift(1);
console.log(arr);
let name2=["vaskar","utsab","surya","sohan"];
console.log(name2)
name2.unshift(123)
console.log(name2)
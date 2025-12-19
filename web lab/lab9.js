var ar1 =[1,3,5]
var ar2 =[7,8,9]
let newArr = ar1.concat(ar2);
console.log(newArr);

let arr77 = ["welcome","youssef"]
let str =arr77.join(" ");
console.log(str);

let ar = ["a","v","c","f"]
let stored=ar.sort()
console.log(stored)

let ar3= [5,10,20]
console.log(ar3.sort())

let storedNum =  ar3.sort((a,b)=>a-b)
console.log(storedNum);


let sortednum2 = ar3.sort((a,b)=>b-a)
console.log(sortednum2)

var arrayIt =[1,2,3,"youssef","ayman"]
for(var i=0;i<arrayIt.length;i++){
console.log(arrayIt[i])
}

arrayIt.forEach(function(number){
    console.log(number)
})

for(var elemnt of arrayIt){
    console.log(elemnt)
}
 let obj1  = document.getElementById("first");
    console.log(obj1);

let obj2 = document.getElementsByClassName("child1")[1]
    console.log(obj2);

let obj3 = document.getElementsByTagName("h1")[2]
    console.log(obj3);

let obj4 = document.querySelectorAll(".container")
console.log(obj4);

obj1.innerHTML="first h2 <img src='https://www.w3schools.com/css/img_lights.jpg' alt='lights'>"

obj4.style.background="white"
let obj5= document.getElementsByTagName("input")[0];
obj5.setAttribute("type","color");
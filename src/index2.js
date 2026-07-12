let one = document.querySelector(".a")
one.innerHTML="insert";//it modifies the first class which contains name of "a" First matching element

let one1=document.getElementsByClassName("a")
one1[0].innerText="insert 2 student"//here we are using plural so we have to give the index or which class number u want to modify HTMLCollection

let t=document.getElementById("b")
t.innerText="second batch"//this is to modify the id and it is singular One element

//let list=document.get
let three=document.getElementsByTagName("i")[0]
three.innerText="TESC"

document.getElementsByTagName("p")[0].innerText="superman"
document.getElementsByTagName("p")[0].style.color="red"

let four=document.getElementsByClassName("c")
for(let i=0;i<four.length;i++)
{
    four[i].innerText="company"
    four[i].style.color="orange"

}
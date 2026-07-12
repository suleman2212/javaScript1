document.write("Bitwise Oprators<br>")
let c=5
let d=3
document.write(c," & ",d," = ",c&d,"<br>")
document.write(c," | ",d," = ",c|d,"<br>")
document.write("~ ",d," = ",~d,"<br>")
document.write("left shift *2 << ",c<<d,"<br>")
document.write("right shift /2 >> ",c>>d,"<br>")
document.write("xor ",c," ^ ",d," = ",c^d,"<br>")



document.write("<br><br><br>Arithmetic Operations<br>")

let a=25
document.write("Addition : ",a," + ",a," = ",a+a,"<br>")
document.write("Substraction : ",a," - ",a," = ",a-a,"<br>")
document.write("Multiplication : ",a," * ",a," = ",a*a,"<br>")
document.write("Power : ",2," ** ",2," = ",2**2,"<br>")
document.write("Division : ",a," / ",a," = ",a/a,"<br>")
document.write("Module : ",a," % ",2," = ",a%2,"<br>")


document.write("<br><br><br>Relational Operations<br>")
document.write("equals : ",a," == ",a," = ",a=='25',"<br>")
document.write("strict equals : ",a," === ",a," = ",a==='25',"<br>")
document.write("Less than : ",a," < ",2," = ",a<2,"<br>")
document.write("Greater than : ",a," > ",2," = ",a>2,"<br>")
document.write("Does'nt equal to : ",a," != ",2," = ",a!=2,"<br>")


document.write("<br><br><br>Operations<br>")
document.write("And  : ",a," == ",a," && ",a," == ",26," = ",a=='26',"<br>")
document.write("OR : ",a," == ",a," || ",a," == ",25," = ",a=='25',"<br>")
document.write("ExOR : ",a," == ",a," ^ ",a," == ",25," = ",a^25,"<br>")


document.write("<br><br><br>Conditional Statements<br>")
document.write("if else statement<br>")
let b=45
if(a>b)
{
    document.write(a," is greater then ",b)
}else{
    document.write(a," is less then "+b)
}
document.write("<br><br>")
document.write("else if statement<br>")
if(a>b)
{
    document.write(a," is greater then ",b)
}else if(b==a){
    document.write(a," is == then "+b)
}else{
    document.write(a," is less then "+b)
}
document.write("<br><br>")
document.write("switch statement<br>")
switch(a)
{
    case 20:
        document.write("a is equals to ",20)
        break
    case 25:
        document.write("a is equals to ",25)
        break
    default:
        document.write("non of the above is equals to a value")
}

document.write("<br><br><br>Loops<br>")
document.write("for loop<br>")
for(let i=5;i>=1;i--)
{
    document.write(i," -> ")
}
document.write("<br><br>while loop<br>")
i=0
while(i<10)
{
    i++
    document.write(i," -> ")
}

document.write("<br><br>do while loop<br>")
i=5
do{
    document.write(i+" -> ")
    i++
}while(i<=10)
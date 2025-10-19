let inputslider=document.getElementById("inputslider");
let slidervalue=document.getElementById("slidervalue");
let passbox=document.getElementById("passbox");
let lowercase=document.getElementById("lowercase");
let uppercase=document.getElementById("uppercase");
let numbers=document.getElementById("numbers");
let symbols=document.getElementById("symbols");
let genbtn=document.getElementById("genbtn");
let copybtn=document.getElementById("copyicon");

slidervalue.textContent=inputslider.value;

inputslider.addEventListener("input",()=>{
    slidervalue.textContent=inputslider.value;
});

genbtn.addEventListener("click",()=>{
   passbox.value=generatePassword();
   copybtn.style.color="black";
});

let upperchars="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerchars="abcdefghijklmnopqrstuvwxyz";
let numberchars="0123456789";
let symbolchars="!@#$%&_*";


function generatePassword(){
     let genpassword="";
    

    let allchars="";
    allchars += lowercase.checked ? lowerchars : "";
    allchars += uppercase.checked ? upperchars : "";
    allchars += numbers.checked ? numberchars : "";
    allchars += symbols.checked ? symbolchars : "";


    let i=1;
    while(i<=inputslider.value){
     genpassword +=allchars.charAt(Math.floor(Math.random()*allchars.length));
     i++;
    }
     
     return genpassword;
}

copybtn.addEventListener("click",()=>{

    if(passbox.value != "" || passbox.value.length>=1){
        navigator.clipboard.writeText(passbox.value);
        copybtn.style.color="gray";

    }
   
});

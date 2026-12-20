let colstring= "0123456789ABCDEF";


let genbtn= document.querySelector("#generateBtn");
let rbtn= document.querySelector("#resetBtn")
let copbtn= document.querySelector("#copyBtn")
let bodycol= document.querySelector("body")

let colcode= document.querySelector("#colorCode")

genbtn.addEventListener("click", function(){
    let strings="#";
    for(let i=0;i<6;i++){
        let randomIndex= Math.floor(Math.random()*colstring.length)
        let randchar= colstring[randomIndex]
        strings+=randchar;
    }
    colcode.innerText= strings;
    bodycol.style.backgroundColor= strings;
})

copbtn.addEventListener("click", function(){
    let strings= colcode.innerText;
    navigator.clipboard.writeText(strings);
    copbtn.innerText="Copied!"
    setTimeout(function(){
        copbtn.innerText="Copy Color"
    },2000)
})

rbtn.addEventListener("click", function(){
    bodycol.style.backgroundColor="white";
    colcode.innerText="#FFFFFF";
})


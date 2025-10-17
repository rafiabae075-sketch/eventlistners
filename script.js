const btnRef =document.getElementById("btn-click");
const divRef =document.getElementById("counter")


btnRef.addEventListener("click",()=>{
    divRef.innerHTML = Number(divRef.innerHTML)+1;
});

const paraRef =document.getElementById("para")
paraRef.addEventListener("mouseleave",()=>{
    alert("come out")
});

const bodyRef =document.getElementsByTagName("body");
bodyRef[0].addEventListener("keydown",(e)=>{
    alert(e.key);
});

console.log(" Before 5 Sec");
setTimeout(() => {
    console.log("settimeout 5 Sec");
}, 0);
setInterval(()=>{
    console.log("setTimeout 5 Sec");
},5000);
console.log("After 5 Sec");
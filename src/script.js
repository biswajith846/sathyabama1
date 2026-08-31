let box=document.getElementById("box");
let result=document.getElementById("res");
box.addEventListener("keydown",(e)=>{
    result.innerText=e.key+" pressed";
})
box.addEventListener("keypress",(e)=>{
    result.innerText=e.key+" only key";
})
box.addEventListener("keyup",(e)=>{
    result.innerText=e.key+" resleased"
})
box.addEventListener("keydown",(e)=>{
    if(e.key=="enter"){
        result.innerHTML="enter pressed";
    }
})
box.addEventListener("keydown",(e)=>{
    if(e.ctrlkey && e.key=="c"){
        result.innerHTML="control key combo with c";
    }
})
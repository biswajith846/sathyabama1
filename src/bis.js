let prm=new Promise((resolve,reject)=>{
let a=true;
if(a){
    resolve("hi");  
}
else{
    reject();
}
})
prm.then((msg)=>console.log(`${msg} promise successfull`))
.catch(()=>console.log("promise failed"))


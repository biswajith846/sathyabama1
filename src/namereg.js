register=(name)=>{
    return new Promise((reslove,reject)=>{
        setTimeout(()=>{
            if(name.length>=3)
                reslove("name is valid")
            else
                reject("name not vaild")
        })
    })
}
register("midunaa").then((msg)=>console.log(msg))
.catch((msg)=>console.log(msg))
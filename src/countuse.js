import React  from "react"
import {useState} from "react";
const countuse= () =>{
    const [count,setCount]=useState(0);
    return(
        <div>
            <h1>counter app</h1>
            <h2> counter:{count}</h2>
            <button onClick={()=>setCount(count+1)}>inc</button>
            <button onClick={()=>setCount(count-1)}>dec</button>
        </div>
    )
} 
export default countuse
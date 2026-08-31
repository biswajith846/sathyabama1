import React from "react";
import {useState} from 'react'
const Hide=()=>{
    const [show,setshow]=useState(false);
    return(
        <diV>
            <button onClick={()=>setshow(!show)}>{show?"hide":"show"}</button>
            {show && (<h1>HELLOWW SATHYABAMA....</h1>)}
        </diV>
    )
}
export default Hide;
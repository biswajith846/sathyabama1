import { useState } from "react";
function Voter(){
    const[vote,setVote]=useState({react:0,js:0,angular:0})

    const votevalue=(item)=> {
        setVote({...vote,[item]: vote[item]=1});
        turn (
            <div>
                <h2> </h2>
            </div>

        )
        
    }
}
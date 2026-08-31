import React, { useState } from "react";

const Reverse = () => {
    const [text, setText] = useState("");
    const [reverse, setReverse] = useState("");

    const reverseString = () => {
        const result = text.split("").reverse().join("");
        setReverse(result);
    };

    return (
        <div>
            <h2>REVERSE STRING :</h2>

            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter a string"
            />
             <button onClick={reverseString}>
                Reverse
            </button>
            <p>REVERSE: {reverse}</p>
        </div>
    );
};

export default Reverse;

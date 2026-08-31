import { useState } from "react";

function Reverse1() {
    const [text, setText] = useState("");

    return (
        <div>
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <h3>
                Reversed: {text.split("").reverse().join("")}
            </h3>
        </div>
    );
}

export default Reverse1;

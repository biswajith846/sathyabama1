import React, { useState } from "react";

const Theme = () => {
    const [dark, setDark] = useState(false);

    const style = {
        backgroundColor: dark ? "black" : "white",
        color: dark ? "white" : "black",
        minHeight: "100vh",
        padding: "20px"
    };

    return (
        <div style={style}>
            <h1>{dark ? "Dark Mode" : "Light Mode"}</h1>

            <button onClick={() => setDark(!dark)}>
                Change
            </button>
        </div>
    );
};

export default Theme;
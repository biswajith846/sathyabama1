import React, { useState } from "react";

const NumberGame = () => {
    const [target] = useState(Math.floor(Math.random() * 10) + 1);
    const [guess, setGuess] = useState("");
    const [message, setMessage] = useState("");

    const check = () => {
        const num = Number(guess);

        if (num === target) {
            setMessage("You guessed it right!");
        } else if (num < target) {
            setMessage("Too low!");
        } else {
            setMessage("Too high!");
        }
    };

    return (
        <div>
            <h2>GUESS A NUMBER (1-10)</h2>

            <input
                type="number"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
            />

            <button onClick={check}>
                CHECK
            </button>

            <p>{message}</p>
        </div>
    );
};

export default NumberGame;

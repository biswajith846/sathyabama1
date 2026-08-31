import React, { useState, useEffect } from "react";

const MousePosition = () => {
    const [position, setPosition] = useState({
        x: 0,
        y: 0
    });

    useEffect(() => {
        const handleMouseMove = (event) => {
            setPosition({
                x: event.clientX,
                y: event.clientY
            });
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <div>
            <h2>MOUSE POSITION</h2>

            <h3>X: {position.x}</h3>
            <h3>Y: {position.y}</h3>
        </div>
    );
};

export default MousePosition;

import React, { useMemo, useState } from 'react'
import BagroundChange from './BagroundChange';

const UseMemoDemo = () => {
    const [number, SetNumber] = useState(0);
    const [theme, SetTheme] = useState(false);

    // use memo with arrow function
    const double = useMemo(() => {
        console.log("calculating....");
        return number * 2;


    }, [number])
    const themeStyle = {
        Backgroundcolor: theme ? "black" : "white",
        color: theme ? "black" : "white",
        padding: "20px",
    }
    return (
        <div style={themeStyle}>
            <h2>useMemo Demo</h2>
            <p>Number: {number}</p>
            <p>Double:{double}</p>

            <button onClick={() => SetNumber(number + 1)}>increase number</button>
            <button onClick={() => SetTheme(!theme)}>change theme</button>

        </div>
    )
}

export default UseMemoDemo

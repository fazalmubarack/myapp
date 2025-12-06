import React, { useState } from 'react'

const BagroundChange = () => {
    const [color, setColor] = useState("#00ff00")

    const changeColor = () => {
    if(color==="#00ff00"){
        setColor("#f30c0cff")
    }else {
setColor("#00ff00")
    }
    
    }
    return (
        <div
            style={{ height: "100vh", textAlign: "center", backgroundColor: color }}>
            <h1>baground color changer</h1>
            <button onClick={changeColor}>change color</button>
        </div>
    )
}

export default BagroundChange
